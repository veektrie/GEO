import os
import hashlib
import logging
from sqlalchemy import text

logger = logging.getLogger(__name__)

# Lazy import web3 to handle cases where it might not be installed in some environments
try:
    from web3 import Web3
    WEB3_AVAILABLE = True
except ImportError:
    WEB3_AVAILABLE = False


class BlockchainAdapter:
    def __init__(self):
        self.rpc_url = os.getenv("BASE_RPC_URL")
        self.private_key = os.getenv("STRATA_WALLET_PRIVATE_KEY")
        
        self.enabled = bool(self.rpc_url and self.private_key and WEB3_AVAILABLE)
        if self.enabled:
            self.w3 = Web3(Web3.HTTPProvider(self.rpc_url))
            self.account = self.w3.eth.account.from_key(self.private_key)
        else:
            self.w3 = None
            self.account = None

    def generate_hash(self, content: str) -> str:
        """Deterministically hashes content using SHA-256."""
        return hashlib.sha256(content.encode('utf-8')).hexdigest()

    def anchor_content(self, article_id: int, content: str, engine) -> bool:
        """
        Anchors content hash to Base L2 via 0-ETH transaction data payload.
        """
        content_hash = self.generate_hash(content)
        
        if not self.enabled:
            logger.warning("BlockchainAdapter is disabled (missing Web3, RPC_URL, or Private Key). Skipping anchor.")
            return False
            
        try:
            # Prepare hex payload (0x + hash)
            data_payload = "0x" + content_hash
            
            # Send to ourselves
            to_address = self.account.address
            
            nonce = self.w3.eth.get_transaction_count(self.account.address)
            
            tx = {
                'nonce': nonce,
                'to': to_address,
                'value': 0,
                'gasPrice': self.w3.eth.gas_price,
                'data': data_payload,
                'chainId': self.w3.eth.chain_id
            }
            
            # Estimate gas
            gas_estimate = self.w3.eth.estimate_gas(tx)
            tx['gas'] = int(gas_estimate * 1.2)
            
            signed_tx = self.w3.eth.account.sign_transaction(tx, self.private_key)
            tx_hash_bytes = self.w3.eth.send_raw_transaction(signed_tx.raw_transaction)
            tx_hash = self.w3.to_hex(tx_hash_bytes)
            
            logger.info(f"[BLOCKCHAIN] Successfully anchored article {article_id} to tx {tx_hash}")
            
            # Save to DB
            with engine.begin() as conn:
                conn.execute(
                    text("""
                    INSERT INTO blockchain_anchors (article_id, content_hash, tx_hash, network, status)
                    VALUES (:aid, :ch, :tx, :net, 'confirmed')
                    """),
                    {
                        "aid": article_id,
                        "ch": content_hash,
                        "tx": tx_hash,
                        "net": "Base L2"
                    }
                )
            return True
            
        except Exception as e:
            logger.error(f"[BLOCKCHAIN] Failed to anchor content for article {article_id}: {e}")
            return False

# Global instance
adapter = BlockchainAdapter()

def anchor_content_task(article_id: int, content: str, engine):
    """Entry point for background task."""
    return adapter.anchor_content(article_id, content, engine)
