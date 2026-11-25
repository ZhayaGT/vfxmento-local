// One-shot work only: an idle page has no timer and performs no reads or writes.
export function createPreferenceScheduler(run,{setTimer=setTimeout,clearTimer=clearTimeout,random=Math.random}={}){
 let timer=null,failures=0;
 function cancel(){if(timer!==null)clearTimer(timer);timer=null;}
 function arm(delay){cancel();timer=setTimer(()=>{timer=null;void run();},delay);}
 function schedule(){arm(3000);}
 function retry(){if(timer!==null)return;failures=Math.min(3,failures+1);arm(Math.min(900000,120000*2**failures)+Math.floor(random()*30000));}
 return {schedule,cancel,succeeded(){failures=0;},failed:retry,get scheduled(){return timer!==null;}};
}
