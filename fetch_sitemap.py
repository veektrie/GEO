import urllib.request
import urllib.error
import sys

url = "https://aeostrata.com/sitemap.xml"
req = urllib.request.Request(url, headers={'User-Agent': 'Googlebot/2.1 (+http://www.google.com/bot.html)'})
try:
    with urllib.request.urlopen(req) as response:
        print("Status:", response.status)
        print("Headers:")
        for k, v in response.headers.items():
            print(f"  {k}: {v}")
except urllib.error.HTTPError as e:
    print(f"HTTP Error: {e.code}")
    print("Headers:")
    for k, v in e.headers.items():
        print(f"  {k}: {v}")
except Exception as e:
    print(f"Error: {e}")
