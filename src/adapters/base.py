from abc import ABC, abstractmethod

class BaseAdapter(ABC):
    """
    The Base Interface for all CMS Adapters.
    Ensures that the Router doesn't care how the CMS works, 
    it just calls deploy() with standard JSON.
    """
    @abstractmethod
    def deploy(self, payload: dict, credentials: dict) -> bool:
        """
        Takes the standard payload and pushes it to the CMS.
        Must return True if successful, False otherwise.
        """
        pass
