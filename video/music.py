import numpy as np,wave
SR=48000;DUR=16.0;BPM=118;b=60/BPM;n=int(SR*DUR);out=np.zeros((n,2))
t=lambda d:np.arange(int(SR*d))/SR
def add(sig,at,pan=0.0,g=1.0):
    i=int(at*SR);sig=sig[:max(0,n-i)]*g
    out[i:i+len(sig),0]+=sig*(1-pan)/1.0;out[i:i+len(sig),1]+=sig*(1+pan)/1.0
def kick():
    x=t(.45);f=48+110*np.exp(-x*28);return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x*7)
def clap():
    x=t(.25);return np.random.randn(len(x))*np.exp(-x*22)*.5
def hat(o=False):
    x=t(.12 if not o else .3);s=np.random.randn(len(x));s=np.diff(np.concatenate([[0],s]));return s*np.exp(-x*(55 if not o else 14))*.18
def note(m):return 440*2**((m-69)/12)
def pluck(m,d=.5):
    x=t(d);f=note(m);s=sum(np.sin(2*np.pi*f*k*x)/k**1.3 for k in range(1,6));return s*np.exp(-x*6)*.12
def pad(ms,d):
    x=t(d);env=np.minimum(1,x/.4)*np.minimum(1,(d-x)/.5)
    return sum(np.sin(2*np.pi*note(m)*x+.3*np.sin(2*np.pi*note(m)*.5*x)) for m in ms)*env*.035
def bass(m,d):
    x=t(d);f=note(m);s=np.sign(np.sin(2*np.pi*f*x))*.4+np.sin(2*np.pi*f*x);return s*np.exp(-x*4)*.16
def whoosh(d):
    x=t(d);s=np.random.randn(len(x));k=np.exp(-((x-d*.6)/(d*.25))**2)
    a=np.zeros_like(s);c=0
    for i in range(len(s)):c+=0.05*(s[i]-c);a[i]=c
    return a*k*1.6
chords=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]]  # Fmaj7 Em7 Dm7 Cmaj7
roots=[41,40,38,36]
bar=4*b;nb=int(DUR/bar)+1
for B in range(nb):
    c=chords[B%4];at=B*bar
    add(pad(c,bar+.3),at,0,1)
    for e in range(8):
        tt=at+e*b/2
        if B>=1 or e>=4:add(hat(e%4==3),tt,.3 if e%2 else -.3)
        if B>=1:add(bass(roots[B%4]+(12 if e in(3,6) else 0),b/2),tt,0,1 if e%2==0 else .7)
    for k,m in enumerate([0,2,1,3,2,0,3,1]):
        if B>=1:add(pluck(c[m]+12,.4),at+k*b/2,(-.4 if k%2 else .4))
    for q in range(4):
        if B>=1:add(kick(),at+q*b,0,.9)
        if B>=1 and q in(1,3):add(clap(),at+q*b,0,.8)
# whoosh with cursor swipes
for s in [7.9,8.3,9.1,9.8,10.15,10.95]:add(whoosh(.45),s-.25,0,.9)
fade=np.ones(n);fl=int(1.2*SR);fade[-fl:]=np.linspace(1,0,fl);fi=int(.05*SR);fade[:fi]=np.linspace(0,1,fi)
out*=fade[:,None];out/=np.abs(out).max()*1.12
w=wave.open('/home/ubuntu/repos/devin-wrapped/video/music.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR)
w.writeframes((out*32767).astype('<i2').tobytes());w.close();print('ok')
