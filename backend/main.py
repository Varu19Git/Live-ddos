from fastapi import FastAPI,WebSocket
import random
import asyncio
import os
import requests
from dotenv import load_dotenv

app=FastAPI()
load_dotenv()

API_KEY=os.getenv("OTX_API_KEY")
if not API_KEY:
    raise RuntimeError("OTX_API_KEY not found in environment")

def random_geo():
    return [
        round(random.uniform(-60,60),4),
        round(random.uniform(-180,180),4)
    ]
OTX_URL="https://otx.alienvault.com/api/v1/indicators/export"

HEADERS={
        "X-OTX-API-KEY":API_KEY
    }

@app.websocket("/ws")
async def websocket_endpoint(ws:WebSocket):
    await ws.accept()
    print("Client Connected")
    
    while True:
        try:
            response=requests.get(OTX_URL,headers=HEADERS,timeout=10) 
            ip_list=response.text.splitlines()

            malicious_ip=random.choice(ip_list)

            attack_event={
                "ip":malicious_ip,
                "source":random_geo(),
                "target":random_geo(),
                "type":random.choice(["UDP FLOOD","TCP SYN","ICMP"])
            }

            await ws.send_json(attack_event)
            await asyncio.sleep(3)

        except Exception as e:
            print("Error:",e)
            await asyncio.sleep(5)    

    