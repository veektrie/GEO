import os
import sys

# Ensure src is in the python path for internal imports
sys.path.insert(0, os.path.dirname(__file__))

from celery import Celery
from celery.schedules import crontab

# Priority: Use REDIS_URL (Render/Production), then CELERY_BROKER_URL, then local SQLite fallback
redis_url = os.environ.get("REDIS_URL")
db_url = os.environ.get("CELERY_BROKER_URL", redis_url or "sqla+sqlite:///celery_broker.sqlite")
res_url = os.environ.get("CELERY_RESULT_BACKEND", redis_url or "db+sqlite:///celery_results.sqlite")

app = Celery(
    "geo_engine",
    broker=db_url,
    backend=res_url,
    include=["tasks"]
)

# Optional configuration
app.conf.update(
    result_expires=3600,
)

# Configure periodic tasks
app.conf.beat_schedule = {
    'self-healing-link-graph-monthly': {
        'task': 'tasks.heal_link_graph',
        # Runs at midnight on the 1st day of every month
        'schedule': crontab(day_of_month='1', hour='0', minute='0'),
    },
    'knowledge-graph-refresh-monthly': {
        'task': 'tasks.refresh_all_knowledge_graphs',
        # Runs at 02:00 on the 1st day of every month
        # (2h offset from link-graph heal to avoid DB contention)
        'schedule': crontab(day_of_month='1', hour='2', minute='0'),
    },
    'billing-monthly-credit-grants': {
        'task': 'tasks.billing_grant_monthly_credits',
        # Runs at 01:00 on the 1st of every month (after link graph heal)
        'schedule': crontab(day_of_month='1', hour='1', minute='0'),
    },
    'billing-daily-low-balance-sweep': {
        'task': 'tasks.billing_low_balance_sweep',
        # Runs daily at 06:00 UTC to trigger auto top-ups for eligible wallets
        'schedule': crontab(hour='6', minute='0'),
    },
    'gsc-daily-sync-and-heal': {
        'task': 'tasks.sync_gsc_analytics_all_tenants',
        # Runs daily at 04:00 UTC to pull organic search clicks/CTR and heal underperforming content
        'schedule': crontab(hour='4', minute='0'),
    },
    'cencori-daily-cost-sync': {
        'task': 'tasks.sync_cencori_costs',
        # Runs daily at 05:00 UTC — after GSC sync (04:00), before billing sweep (06:00).
        # No-ops unless CENCORI_ANALYTICS_ENABLED=true is set in .env.
        'schedule': crontab(hour='5', minute='0'),
    },
}
app.conf.timezone = 'UTC'

