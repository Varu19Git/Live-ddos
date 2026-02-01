from fastapi import FastAPI,WebSocket
import random
import asyncio

app=FastAPI()

@app.websocket("/ws")
async def websocket_endpoint(ws:WebSocket):
    await ws.accept()
    while True:
        attack={
            "source":[
                random.uniform(-60,60),
                random.uniform(-100,180)
            ],
            "target":[
                random.uniform(-60,60),
                random.uniform(-180,180)
            ],
            "type":random.choice(["UDP Flood","TCP SYN","IMCP"])
        }
        await ws.send_json(attack)
        await asyncio.sleep(2)