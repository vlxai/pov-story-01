import os,json,urllib.request,urllib.error,time
cf=os.environ.get('CF_TOKEN2') or os.environ.get('CF_TOKEN')
req=urllib.request.Request('https://api.cloudflare.com/client/v4/accounts/e3aa9377378b97b43c20b52371a84276/storage/kv/namespaces/240872c259c54b34a02ccf26673c3447/values/pachat%3Atoken',headers={'Authorization':'Bearer '+cf})
t=urllib.request.urlopen(req).read().decode().strip()
T=urllib.request.urlopen('https://raw.githubusercontent.com/vlxai/pov-story-01/main/tmp/pally-lyra-msg.txt').read().decode()
def call(u,d=None):
    h={'Content-Type':'application/json','Authorization':'Bearer '+t}
    q=urllib.request.Request(u,data=json.dumps(d,ensure_ascii=False).encode() if d else None,headers=h)
    try:
        with urllib.request.urlopen(q) as x: return x.status,x.read().decode()
    except urllib.error.HTTPError as e: return e.code,e.read().decode()
u='https://pachat.ai/api/v1/groups/C9dsAaOKAz1SM4mW/messages'
s,x=call(u,{'text':T,'opKey':'pally-lyra-review-20270101','replyTo':78})
print('SENT',s,x[:300])
if s==409:
    s,x=call(u,{'text':T,'opKey':'pally-lyra-review-20270101b','replyTo':78,'ignoreNew':True})
    print('SENT2',s,x[:300])
time.sleep(2)
s,x=call('https://pachat.ai/api/v1/groups/C9dsAaOKAz1SM4mW/messages?limit=1')
print('VERIFY',s,x[:800])
