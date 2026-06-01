import { useState, useEffect, useRef } from "react";

const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Share+Tech+Mono&family=Rajdhani:wght@400;500;600;700&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    :root{
      --bg:#03060b;--bg2:#060d16;--panel:rgba(4,14,28,0.9);
      --c1:#00ffe7;--c2:#0055ff;--c3:#bf00ff;--c4:#ff003c;
      --gold:#ffd000;--text:#ddeeff;--dim:#4a7090;
      --glow1:rgba(0,255,231,0.15);--glow3:rgba(191,0,255,0.12);
    }
    html{scroll-behavior:smooth}
    body{background:var(--bg);color:var(--text);font-family:'Rajdhani',sans-serif;overflow-x:hidden}
    ::-webkit-scrollbar{width:3px}
    ::-webkit-scrollbar-thumb{background:var(--c1)}
    .mono{font-family:'Share Tech Mono',monospace}
    .orb{font-family:'Orbitron',sans-serif}

    /* SCANLINE overlay */
    body::after{
      content:'';position:fixed;inset:0;pointer-events:none;z-index:9997;
      background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.03) 2px,rgba(0,0,0,0.03) 4px);
    }

    /* PROGRESS */
    #prog{position:fixed;top:0;left:0;height:2px;z-index:9999;
      background:linear-gradient(90deg,var(--c2),var(--c1),var(--c3));transition:width .1s}

    /* NAV */
    nav{
      position:fixed;top:0;left:0;right:0;z-index:1000;height:60px;
      display:flex;align-items:center;justify-content:space-between;padding:0 2rem;
      background:rgba(3,6,11,0.92);backdrop-filter:blur(16px);
      border-bottom:1px solid rgba(0,255,231,0.1);
    }
    .nlogo{font-family:'Orbitron',sans-serif;font-weight:900;font-size:1.1rem;
      color:var(--c1);letter-spacing:3px;cursor:pointer;text-shadow:0 0 20px var(--c1)}
    .nlinks{display:flex;gap:2px;align-items:center;flex-wrap:wrap}
    .nl{font-family:'Share Tech Mono',monospace;font-size:.72rem;color:var(--dim);
      padding:5px 9px;cursor:pointer;letter-spacing:1px;transition:all .2s;
      border:1px solid transparent;border-radius:2px}
    .nl:hover,.nl.on{color:var(--c1);border-color:rgba(0,255,231,0.2);background:rgba(0,255,231,0.05)}
    .ncv{font-family:'Orbitron',sans-serif;font-size:.65rem;font-weight:700;
      padding:7px 14px;border-radius:2px;cursor:pointer;letter-spacing:2px;
      background:transparent;color:var(--c1);border:1px solid var(--c1);transition:all .3s}
    .ncv:hover{background:var(--c1);color:#000;box-shadow:0 0 25px rgba(0,255,231,0.5)}
    .mbtn{display:none;background:none;border:none;color:var(--c1);font-size:1.4rem;cursor:pointer}
    @media(max-width:768px){.nlinks{display:none}.nlinks.open{display:flex;flex-direction:column;
      position:fixed;top:60px;left:0;right:0;background:rgba(3,6,11,.98);
      padding:1rem;border-bottom:1px solid rgba(0,255,231,.1)}.mbtn{display:block}}

    /* HERO */
    #hero{min-height:100vh;display:flex;align-items:center;justify-content:center;
      position:relative;overflow:hidden;padding-top:60px}
    .hbg{position:absolute;inset:0;
      background:
        radial-gradient(ellipse 70% 50% at 30% 50%,rgba(0,85,255,.1) 0%,transparent 60%),
        radial-gradient(ellipse 50% 40% at 80% 30%,rgba(191,0,255,.08) 0%,transparent 60%),
        radial-gradient(ellipse 40% 60% at 60% 80%,rgba(0,255,231,.05) 0%,transparent 60%)}
    .grid2{position:absolute;inset:0;
      background-image:linear-gradient(rgba(0,255,231,.025) 1px,transparent 1px),
        linear-gradient(90deg,rgba(0,255,231,.025) 1px,transparent 1px);
      background-size:40px 40px}
    .hinner{position:relative;z-index:1;display:grid;grid-template-columns:1fr 1fr;
      gap:4rem;align-items:center;max-width:1100px;width:100%;padding:2rem}
    @media(max-width:768px){.hinner{grid-template-columns:1fr;text-align:center}}

    /* ROBOT AVATAR */
    .avatar-wrap{display:flex;justify-content:center;align-items:center;position:relative}
    .avatar-ring{
      width:300px;height:300px;border-radius:50%;position:relative;
      border:1px solid rgba(0,255,231,.2);
      box-shadow:0 0 60px rgba(0,255,231,.1),inset 0 0 60px rgba(0,85,255,.05);
      animation:ring-spin 20s linear infinite;
    }
    .avatar-ring::before{content:'';position:absolute;inset:-12px;border-radius:50%;
      border:1px dashed rgba(0,255,231,.1);animation:ring-spin 12s linear infinite reverse}
    .avatar-ring::after{content:'';position:absolute;inset:-24px;border-radius:50%;
      border:1px solid rgba(191,0,255,.1);animation:ring-spin 30s linear infinite}
    @keyframes ring-spin{to{transform:rotate(360deg)}}
    .robot-svg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;animation:float-bot 4s ease-in-out infinite}
    @keyframes float-bot{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
    .avatar-dot{position:absolute;width:8px;height:8px;border-radius:50%;background:var(--c1);
      box-shadow:0 0 12px var(--c1)}
    .scan-line{position:absolute;left:10%;right:10%;height:2px;
      background:linear-gradient(90deg,transparent,var(--c1),transparent);
      opacity:.6;animation:scan 3s ease-in-out infinite}
    @keyframes scan{0%{top:20%;opacity:.6}50%{top:80%;opacity:.3}100%{top:20%;opacity:.6}}

    /* HERO TEXT */
    .htag{display:inline-flex;align-items:center;gap:8px;
      border:1px solid rgba(0,255,231,.2);border-radius:2px;padding:5px 14px;margin-bottom:1.5rem;
      font-family:'Share Tech Mono',monospace;font-size:.7rem;color:var(--c1);
      background:rgba(0,255,231,.04);animation:fadeup .8s both}
    .hpulse{width:6px;height:6px;background:var(--gold);border-radius:50%;
      box-shadow:0 0 8px var(--gold);animation:pulse 2s infinite}
    @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(1.6)}}
    @keyframes fadeup{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
    .hname{font-family:'Orbitron',sans-serif;font-weight:900;
      font-size:clamp(2.5rem,5vw,4.5rem);line-height:1;margin-bottom:.75rem;
      animation:fadeup .8s .15s both}
    .hname span{display:block;
      background:linear-gradient(135deg,#fff 0%,var(--c1) 40%,var(--c3) 100%);
      -webkit-background-clip:text;-webkit-text-fill-color:transparent}
    .htype{font-family:'Share Tech Mono',monospace;font-size:clamp(.85rem,1.5vw,1rem);
      color:var(--c1);margin-bottom:1rem;min-height:1.5em;animation:fadeup .8s .3s both}
    .hsub{font-size:.9rem;color:var(--dim);line-height:1.7;margin-bottom:2rem;
      max-width:460px;animation:fadeup .8s .45s both}
    .hbtns{display:flex;gap:.75rem;flex-wrap:wrap;animation:fadeup .8s .6s both}
    @media(max-width:768px){.hbtns{justify-content:center}.hsub{margin:0 auto 2rem}}
    .bp{font-family:'Orbitron',sans-serif;font-size:.65rem;font-weight:700;letter-spacing:2px;
      padding:12px 24px;border-radius:2px;cursor:pointer;border:none;transition:all .3s;
      background:linear-gradient(135deg,var(--c2),var(--c1));color:#000}
    .bp:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(0,255,231,.4)}
    .bg{font-family:'Orbitron',sans-serif;font-size:.65rem;font-weight:600;letter-spacing:2px;
      padding:11px 20px;border-radius:2px;cursor:pointer;transition:all .3s;
      background:transparent;color:var(--c1);border:1px solid rgba(0,255,231,.4)}
    .bg:hover{background:rgba(0,255,231,.08);box-shadow:0 0 20px rgba(0,255,231,.15)}
    .bi{width:40px;height:40px;border-radius:2px;cursor:pointer;font-size:1rem;
      background:transparent;color:var(--dim);border:1px solid rgba(255,255,255,.08);
      display:flex;align-items:center;justify-content:center;transition:all .3s}
    .bi:hover{color:var(--c1);border-color:rgba(0,255,231,.3);background:rgba(0,255,231,.06)}

    /* STATS BAR */
    .stats-bar{display:flex;gap:0;border-top:1px solid rgba(0,255,231,.1);
      border-bottom:1px solid rgba(0,255,231,.1);margin:3rem 0;background:rgba(4,14,28,.6)}
    .stat-item{flex:1;text-align:center;padding:1.5rem 1rem;border-right:1px solid rgba(0,255,231,.1);position:relative;overflow:hidden}
    .stat-item:last-child{border-right:none}
    .stat-item::before{content:'';position:absolute;inset:0;
      background:linear-gradient(180deg,rgba(0,255,231,.03),transparent);opacity:0;transition:.3s}
    .stat-item:hover::before{opacity:1}
    .snum{font-family:'Orbitron',sans-serif;font-size:2rem;font-weight:900;
      background:linear-gradient(135deg,var(--c1),var(--c3));
      -webkit-background-clip:text;-webkit-text-fill-color:transparent}
    .slbl{font-family:'Share Tech Mono',monospace;font-size:.65rem;color:var(--dim);letter-spacing:2px;margin-top:.25rem}

    /* SECTIONS */
    .sec{padding:5rem 2rem;max-width:1200px;margin:0 auto}
    .stag{font-family:'Share Tech Mono',monospace;font-size:.65rem;color:var(--c1);
      letter-spacing:4px;margin-bottom:.5rem;display:flex;align-items:center;gap:10px}
    .stag::before{content:'';width:24px;height:1px;background:var(--c1);box-shadow:0 0 6px var(--c1)}
    .stitle{font-family:'Orbitron',sans-serif;font-weight:900;
      font-size:clamp(1.6rem,3.5vw,2.8rem);margin-bottom:2.5rem;line-height:1.1}
    .stitle em{font-style:normal;color:var(--c1)}

    /* CARD */
    .card{background:var(--panel);border:1px solid rgba(0,255,231,.1);
      border-radius:4px;transition:all .3s;backdrop-filter:blur(12px)}
    .card:hover{border-color:rgba(0,255,231,.3);box-shadow:0 0 40px rgba(0,255,231,.06)}

    /* ABOUT */
    .agrid{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem}
    @media(max-width:768px){.agrid{grid-template-columns:1fr}}
    .acard{padding:2rem}
    .atitle{font-family:'Share Tech Mono',monospace;font-size:.7rem;color:var(--c1);
      letter-spacing:3px;margin-bottom:1.25rem;padding-bottom:.75rem;
      border-bottom:1px solid rgba(0,255,231,.1)}
    .edu-tl{border-left:1px solid rgba(0,255,231,.2);padding-left:1.5rem}
    .edu-node{position:relative;padding-bottom:1.75rem}
    .edu-node:last-child{padding-bottom:0}
    .edu-node::before{content:'';position:absolute;left:-1.65rem;top:5px;
      width:7px;height:7px;border-radius:50%;background:var(--c1);
      box-shadow:0 0 10px var(--c1),0 0 20px rgba(0,255,231,.3)}
    .eyr{font-family:'Share Tech Mono',monospace;font-size:.65rem;color:var(--c1);margin-bottom:.2rem}
    .edeg{font-family:'Orbitron',sans-serif;font-size:.78rem;font-weight:700;margin-bottom:.2rem;line-height:1.3}
    .esch{font-size:.82rem;color:var(--dim);line-height:1.5}
    .egrd{font-family:'Share Tech Mono',monospace;font-size:.7rem;color:#00ff88;margin-top:.2rem}
    .info-grid{display:grid;grid-template-columns:1fr 1fr;gap:.6rem;margin-top:1.25rem}
    .iitem{padding:.7rem 1rem;background:rgba(0,255,231,.03);border:1px solid rgba(0,255,231,.08);border-radius:3px}
    .ilbl{font-family:'Share Tech Mono',monospace;font-size:.6rem;color:var(--dim);margin-bottom:.2rem}
    .ival{font-size:.82rem;font-weight:600}

    /* SKILLS */
    .skgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:1.25rem}
    .skcard{padding:1.5rem}
    .skcname{font-family:'Share Tech Mono',monospace;font-size:.68rem;color:var(--c1);
      letter-spacing:2px;margin-bottom:1.5rem;display:flex;align-items:center;gap:8px}
    .ski{margin-bottom:1.1rem}
    .skrow{display:flex;justify-content:space-between;font-size:.82rem;font-weight:600;margin-bottom:.35rem}
    .skpct{font-family:'Share Tech Mono',monospace;font-size:.65rem;color:var(--dim)}
    .skbar{height:3px;background:rgba(255,255,255,.05);border-radius:1px;overflow:hidden}
    .skfill{height:100%;border-radius:1px;background:linear-gradient(90deg,var(--c2),var(--c1));
      box-shadow:0 0 6px var(--c1);transition:width 1.6s cubic-bezier(.4,0,.2,1)}

    /* PROJECTS */
    .pgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:1.25rem}
    .pcard{padding:1.75rem;position:relative;overflow:hidden}
    .pcard::after{content:'';position:absolute;top:0;left:0;right:0;height:1px;
      background:linear-gradient(90deg,transparent,var(--c1),var(--c3),transparent);
      transform:scaleX(0);transform-origin:left;transition:.5s}
    .pcard:hover::after{transform:scaleX(1)}
    .pimg{height:140px;border-radius:3px;margin-bottom:1.25rem;overflow:hidden;
      background:linear-gradient(135deg,rgba(0,85,255,.15),rgba(191,0,255,.15));
      display:flex;align-items:center;justify-content:center;font-size:3.5rem;
      border:1px solid rgba(0,255,231,.08);position:relative}
    .pimg::after{content:'';position:absolute;inset:0;
      background:linear-gradient(180deg,transparent 40%,rgba(3,6,11,.9))}
    .pnum{font-family:'Share Tech Mono',monospace;font-size:.62rem;color:var(--c1);margin-bottom:.4rem;letter-spacing:2px}
    .ptitle{font-family:'Orbitron',sans-serif;font-size:.82rem;font-weight:700;margin-bottom:.75rem;line-height:1.35}
    .pdesc{font-size:.83rem;color:var(--dim);margin-bottom:1rem;line-height:1.65}
    .ttags{display:flex;flex-wrap:wrap;gap:.35rem;margin-bottom:1rem}
    .tt{font-family:'Share Tech Mono',monospace;font-size:.6rem;
      padding:3px 7px;border-radius:2px;
      background:rgba(0,255,231,.06);border:1px solid rgba(0,255,231,.15);color:var(--c1)}
    .pbtns{display:flex;gap:.5rem}
    .pb{font-family:'Orbitron',sans-serif;font-size:.6rem;font-weight:700;letter-spacing:1px;
      padding:7px 12px;border-radius:2px;cursor:pointer;transition:all .2s}
    .pb1{background:rgba(0,85,255,.2);border:1px solid rgba(0,85,255,.4);color:var(--c1)}
    .pb1:hover{background:rgba(0,85,255,.4)}
    .pb2{background:transparent;border:1px solid rgba(255,255,255,.08);color:var(--dim)}
    .pb2:hover{border-color:var(--dim);color:var(--text)}

    /* INTERNSHIP */
    .icard{padding:2.5rem;max-width:820px}
    .ibadge{display:inline-flex;align-items:center;gap:6px;margin-bottom:1.5rem;
      background:rgba(0,255,136,.08);border:1px solid rgba(0,255,136,.25);
      color:#00ff88;padding:4px 12px;border-radius:2px;
      font-family:'Share Tech Mono',monospace;font-size:.65rem}
    .itop{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;margin-bottom:1.25rem}
    .ititle{font-family:'Orbitron',sans-serif;font-size:1rem;font-weight:800;margin-bottom:.4rem}
    .iorg{font-family:'Share Tech Mono',monospace;font-size:.7rem;color:var(--c1)}
    .idate{font-family:'Share Tech Mono',monospace;font-size:.65rem;color:var(--dim);
      padding:6px 12px;border-radius:2px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);text-align:right}
    .iskills{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:.6rem;margin-top:1.25rem}
    .iskill{padding:7px 12px;background:rgba(0,255,231,.04);border:1px solid rgba(0,255,231,.12);
      border-radius:2px;text-align:center;font-size:.78rem;font-weight:600}

    /* CERTS */
    .cgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:1rem}
    .ccard{padding:1.1rem 1.4rem;display:flex;align-items:center;gap:1rem}
    .cico{width:42px;height:42px;border-radius:3px;flex-shrink:0;
      background:linear-gradient(135deg,rgba(0,85,255,.25),rgba(191,0,255,.25));
      border:1px solid rgba(0,255,231,.15);display:flex;align-items:center;justify-content:center;font-size:1.1rem}
    .cname{font-size:.8rem;font-weight:600;line-height:1.35;margin-bottom:.15rem}
    .corg{font-family:'Share Tech Mono',monospace;font-size:.6rem;color:var(--dim)}
    .cvfy{margin-left:auto;padding:5px 10px;background:rgba(0,255,231,.06);
      border:1px solid rgba(0,255,231,.15);border-radius:2px;color:var(--c1);
      cursor:pointer;font-family:'Share Tech Mono',monospace;font-size:.6rem;flex-shrink:0;transition:all .2s}
    .cvfy:hover{background:rgba(0,255,231,.15)}

    /* CONTACT */
    .cogrid{display:grid;grid-template-columns:1fr 1fr;gap:1.5rem}
    @media(max-width:768px){.cogrid{grid-template-columns:1fr}}
    .colist{display:flex;flex-direction:column;gap:.75rem}
    .coitem{display:flex;align-items:center;gap:1rem;padding:.9rem 1.1rem;
      background:var(--panel);border:1px solid rgba(0,255,231,.1);border-radius:3px;transition:all .3s;text-decoration:none;color:inherit}
    .coitem:hover{border-color:rgba(0,255,231,.3);background:rgba(0,255,231,.03);transform:translateX(4px)}
    .coico{font-size:1.1rem;width:32px;text-align:center}
    .colbl{font-family:'Share Tech Mono',monospace;font-size:.6rem;color:var(--dim)}
    .coval{font-size:.88rem;font-weight:600}
    .cform{padding:2rem}
    .flbl{font-family:'Share Tech Mono',monospace;font-size:.65rem;color:var(--c1);letter-spacing:1px;display:block;margin-bottom:.45rem}
    .finp{width:100%;padding:10px 14px;border-radius:2px;
      background:rgba(255,255,255,.03);border:1px solid rgba(0,255,231,.12);
      color:var(--text);font-family:'Rajdhani',sans-serif;font-size:.9rem;
      outline:none;transition:all .2s;margin-bottom:1rem}
    .finp:focus{border-color:var(--c1);box-shadow:0 0 0 2px rgba(0,255,231,.08)}
    textarea.finp{resize:vertical;min-height:110px;margin-bottom:1rem}
    .fsbmt{width:100%;padding:13px;border-radius:2px;border:none;cursor:pointer;
      font-family:'Orbitron',sans-serif;font-size:.7rem;font-weight:700;letter-spacing:2px;
      background:linear-gradient(135deg,var(--c2),var(--c1));color:#000;transition:all .3s}
    .fsbmt:hover{transform:translateY(-1px);box-shadow:0 8px 28px rgba(0,255,231,.35)}

    /* RESUME */
    .rbox{padding:2rem;text-align:center}
    .rprev{height:420px;border-radius:4px;margin-top:1.5rem;
      background:linear-gradient(135deg,rgba(0,85,255,.08),rgba(191,0,255,.08));
      border:1px dashed rgba(0,255,231,.15);display:flex;align-items:center;
      justify-content:center;flex-direction:column;gap:1rem}
    .rinfo{display:grid;grid-template-columns:1fr 1fr;gap:.75rem;margin-top:1.5rem;max-width:480px}
    .ri{display:flex;gap:.5rem;align-items:center;padding:8px 12px;
      background:rgba(0,255,231,.04);border:1px solid rgba(0,255,231,.1);border-radius:2px;font-size:.8rem}

    /* ADMIN */
    .adgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1rem}
    .adcard{padding:1.5rem;border-radius:4px;cursor:pointer;text-align:center;transition:all .3s;
      background:var(--panel);border:1px solid rgba(0,255,231,.1)}
    .adcard:hover{border-color:rgba(0,255,231,.35);transform:translateY(-3px);box-shadow:0 16px 40px rgba(0,0,0,.3)}
    .adico{font-size:1.8rem;margin-bottom:.65rem}
    .adlbl{font-family:'Orbitron',sans-serif;font-size:.65rem;font-weight:700;letter-spacing:1px}

    /* CHATBOT */
    .cbot-btn{position:fixed;bottom:2rem;left:1.5rem;z-index:200;
      width:50px;height:50px;border-radius:50%;cursor:pointer;
      background:linear-gradient(135deg,var(--c3),var(--c2));
      border:none;color:#fff;font-size:1.3rem;
      box-shadow:0 6px 24px rgba(191,0,255,.4);transition:all .3s;display:flex;align-items:center;justify-content:center}
    .cbot-btn:hover{transform:scale(1.1)}
    .cbot{position:fixed;bottom:5.5rem;left:1.5rem;z-index:200;width:290px;border-radius:8px;
      overflow:hidden;background:var(--bg2);border:1px solid rgba(0,255,231,.15);
      box-shadow:0 20px 60px rgba(0,0,0,.6);transition:all .3s;transform-origin:bottom left}
    .cbot.hide{transform:scale(.8);opacity:0;pointer-events:none}
    .cbh{padding:.85rem 1.1rem;border-bottom:1px solid rgba(0,255,231,.1);display:flex;align-items:center;gap:.65rem}
    .cbav{width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,var(--c3),var(--c2));display:flex;align-items:center;justify-content:center;font-size:.9rem}
    .cbn{font-family:'Orbitron',sans-serif;font-size:.7rem;font-weight:700}
    .cbs{font-family:'Share Tech Mono',monospace;font-size:.6rem;color:#00ff88}
    .cbmsg{height:190px;overflow-y:auto;padding:.85rem;display:flex;flex-direction:column;gap:.6rem}
    .cm{padding:7px 11px;border-radius:6px;font-size:.78rem;max-width:88%;line-height:1.45}
    .cm.b{background:rgba(0,255,231,.08);border:1px solid rgba(0,255,231,.15);align-self:flex-start}
    .cm.u{background:rgba(0,85,255,.18);border:1px solid rgba(0,85,255,.3);align-self:flex-end}
    .cbi2{padding:.65rem;border-top:1px solid rgba(0,255,231,.1);display:flex;gap:.4rem}
    .cbi2 input{flex:1;background:rgba(255,255,255,.04);border:1px solid rgba(0,255,231,.12);
      border-radius:4px;padding:7px 10px;color:var(--text);font-family:'Rajdhani',sans-serif;font-size:.82rem;outline:none}
    .cbi2 button{background:var(--c2);border:none;border-radius:4px;padding:7px 10px;color:#fff;cursor:pointer}

    /* SOCIAL FLOAT */
    .sfloat{position:fixed;right:1.25rem;top:50%;transform:translateY(-50%);
      display:flex;flex-direction:column;gap:.6rem;z-index:100}
    .sfloat a{width:34px;height:34px;border-radius:3px;display:flex;align-items:center;justify-content:center;
      background:var(--panel);border:1px solid rgba(0,255,231,.1);color:var(--dim);
      font-size:.85rem;transition:all .3s;text-decoration:none}
    .sfloat a:hover{color:var(--c1);border-color:rgba(0,255,231,.3);box-shadow:0 0 12px rgba(0,255,231,.15)}
    @media(max-width:768px){.sfloat{display:none}}

    /* BACK TOP */
    .btop{position:fixed;bottom:2rem;right:1.25rem;z-index:100;
      width:38px;height:38px;border-radius:3px;cursor:pointer;
      background:linear-gradient(135deg,var(--c2),var(--c1));
      border:none;color:#000;font-size:.9rem;display:flex;align-items:center;justify-content:center;
      transition:all .3s;opacity:0;pointer-events:none}
    .btop.on{opacity:1;pointer-events:all}
    .btop:hover{transform:scale(1.08)}

    /* FOOTER */
    footer{border-top:1px solid rgba(0,255,231,.1);padding:2.5rem 2rem;text-align:center;
      background:rgba(6,13,22,.5)}
    .fname{font-family:'Orbitron',sans-serif;font-size:1.4rem;font-weight:900;
      background:linear-gradient(135deg,var(--c1),var(--c3));-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:.4rem}

    /* LOADER */
    .loader{position:fixed;inset:0;z-index:9999;background:var(--bg);
      display:flex;align-items:center;justify-content:center;flex-direction:column;gap:2rem;transition:opacity .8s,visibility .8s}
    .loader.done{opacity:0;visibility:hidden}
    .lring{width:56px;height:56px;border-radius:50%;border:2px solid rgba(0,255,231,.15);
      border-top-color:var(--c1);animation:spin 1s linear infinite}
    @keyframes spin{to{transform:rotate(360deg)}}
    .ltxt{font-family:'Share Tech Mono',monospace;font-size:.72rem;color:var(--c1);letter-spacing:3px}
    .lprog{width:200px;height:1px;background:rgba(0,255,231,.1);border-radius:1px;overflow:hidden}
    .lpfill{height:100%;background:linear-gradient(90deg,var(--c2),var(--c1));animation:lprog 1.8s ease forwards}
    @keyframes lprog{from{width:0}to{width:100%}}

    /* REVEAL */
    .rev{opacity:0;transform:translateY(24px);transition:opacity .7s,transform .7s}
    .rev.vis{opacity:1;transform:translateY(0)}

    /* HEX GRID BG */
    .hex-bg{position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:.3}
  `}</style>
);

// Robot SVG Avatar
const RobotAvatar = () => (
  <svg width="220" height="240" viewBox="0 0 220 240" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="bodyGrad" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#0a2040"/>
        <stop offset="100%" stopColor="#020810"/>
      </radialGradient>
      <filter id="glow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="glow2"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <linearGradient id="cyanGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#0055ff"/>
        <stop offset="100%" stopColor="#00ffe7"/>
      </linearGradient>
      <linearGradient id="purpGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#bf00ff"/>
        <stop offset="100%" stopColor="#0055ff"/>
      </linearGradient>
    </defs>
    {/* Body */}
    <rect x="60" y="100" width="100" height="90" rx="8" fill="url(#bodyGrad)" stroke="#00ffe7" strokeWidth="1" opacity="0.9"/>
    {/* Body details */}
    <rect x="72" y="115" width="76" height="35" rx="4" fill="rgba(0,255,231,0.06)" stroke="rgba(0,255,231,0.2)" strokeWidth="0.5"/>
    <rect x="78" y="121" width="20" height="8" rx="2" fill="rgba(0,85,255,0.3)" stroke="rgba(0,85,255,0.5)" strokeWidth="0.5"/>
    <rect x="102" y="121" width="20" height="8" rx="2" fill="rgba(191,0,255,0.3)" stroke="rgba(191,0,255,0.5)" strokeWidth="0.5"/>
    <rect x="126" y="121" width="14" height="8" rx="2" fill="rgba(0,255,231,0.2)" stroke="rgba(0,255,231,0.3)" strokeWidth="0.5"/>
    {/* Core circle */}
    <circle cx="110" cy="155" r="16" fill="rgba(0,85,255,0.15)" stroke="url(#cyanGrad)" strokeWidth="1.5" filter="url(#glow)"/>
    <circle cx="110" cy="155" r="10" fill="rgba(0,255,231,0.1)" stroke="#00ffe7" strokeWidth="1"/>
    <circle cx="110" cy="155" r="4" fill="#00ffe7" filter="url(#glow2)"/>
    {/* Neck */}
    <rect x="97" y="88" width="26" height="14" rx="3" fill="#060d18" stroke="rgba(0,255,231,0.2)" strokeWidth="0.5"/>
    <line x1="103" y1="91" x2="103" y2="99" stroke="rgba(0,255,231,0.3)" strokeWidth="0.5"/>
    <line x1="110" y1="91" x2="110" y2="99" stroke="rgba(0,255,231,0.4)" strokeWidth="0.5"/>
    <line x1="117" y1="91" x2="117" y2="99" stroke="rgba(0,255,231,0.3)" strokeWidth="0.5"/>
    {/* Head */}
    <rect x="62" y="30" width="96" height="62" rx="12" fill="url(#bodyGrad)" stroke="#00ffe7" strokeWidth="1"/>
    {/* Head top ridge */}
    <rect x="80" y="22" width="60" height="10" rx="3" fill="#060d18" stroke="rgba(0,255,231,0.2)" strokeWidth="0.5"/>
    <rect x="93" y="18" width="34" height="6" rx="2" fill="#050c14" stroke="rgba(0,85,255,0.3)" strokeWidth="0.5"/>
    {/* Eyes */}
    <rect x="74" y="48" width="30" height="18" rx="4" fill="rgba(0,85,255,0.2)" stroke="url(#cyanGrad)" strokeWidth="1.5" filter="url(#glow)"/>
    <rect x="116" y="48" width="30" height="18" rx="4" fill="rgba(0,85,255,0.2)" stroke="url(#cyanGrad)" strokeWidth="1.5" filter="url(#glow)"/>
    {/* Eye pupils */}
    <rect x="82" y="53" width="14" height="8" rx="2" fill="#00ffe7" filter="url(#glow2)" opacity="0.9"/>
    <rect x="124" y="53" width="14" height="8" rx="2" fill="#00ffe7" filter="url(#glow2)" opacity="0.9"/>
    {/* Eye glare */}
    <rect x="83" y="54" width="4" height="3" rx="1" fill="rgba(255,255,255,0.4)"/>
    <rect x="125" y="54" width="4" height="3" rx="1" fill="rgba(255,255,255,0.4)"/>
    {/* Mouth panel */}
    <rect x="82" y="74" width="56" height="10" rx="3" fill="rgba(0,255,231,0.06)" stroke="rgba(0,255,231,0.2)" strokeWidth="0.5"/>
    {[0,1,2,3,4,5,6].map(i=>(
      <rect key={i} x={85+i*7} y={76} width="4" height="6" rx="1"
        fill={i%2===0?"rgba(0,255,231,0.5)":"rgba(0,85,255,0.3)"} stroke="none"/>
    ))}
    {/* Shoulder connectors */}
    <rect x="20" y="108" width="40" height="60" rx="6" fill="url(#bodyGrad)" stroke="rgba(0,255,231,0.15)" strokeWidth="0.5"/>
    <rect x="160" y="108" width="40" height="60" rx="6" fill="url(#bodyGrad)" stroke="rgba(0,255,231,0.15)" strokeWidth="0.5"/>
    {/* Arm details */}
    <rect x="26" y="120" width="28" height="4" rx="1" fill="rgba(0,255,231,0.15)"/>
    <rect x="26" y="130" width="20" height="3" rx="1" fill="rgba(0,85,255,0.25)"/>
    <rect x="26" y="140" width="24" height="3" rx="1" fill="rgba(191,0,255,0.2)"/>
    <rect x="166" y="120" width="28" height="4" rx="1" fill="rgba(0,255,231,0.15)"/>
    <rect x="166" y="130" width="20" height="3" rx="1" fill="rgba(0,85,255,0.25)"/>
    <rect x="166" y="140" width="24" height="3" rx="1" fill="rgba(191,0,255,0.2)"/>
    {/* Legs */}
    <rect x="72" y="190" width="30" height="45" rx="4" fill="url(#bodyGrad)" stroke="rgba(0,255,231,0.15)" strokeWidth="0.5"/>
    <rect x="118" y="190" width="30" height="45" rx="4" fill="url(#bodyGrad)" stroke="rgba(0,255,231,0.15)" strokeWidth="0.5"/>
    {/* Knee joints */}
    <circle cx="87" cy="210" r="5" fill="rgba(0,255,231,0.1)" stroke="rgba(0,255,231,0.3)" strokeWidth="0.5"/>
    <circle cx="133" cy="210" r="5" fill="rgba(0,255,231,0.1)" stroke="rgba(0,255,231,0.3)" strokeWidth="0.5"/>
    {/* Feet */}
    <rect x="66" y="228" width="42" height="12" rx="4" fill="#060d18" stroke="rgba(0,255,231,0.2)" strokeWidth="0.5"/>
    <rect x="112" y="228" width="42" height="12" rx="4" fill="#060d18" stroke="rgba(0,255,231,0.2)" strokeWidth="0.5"/>
    {/* Shoulder bolts */}
    <circle cx="60" cy="107" r="4" fill="#060d18" stroke="rgba(0,255,231,0.3)" strokeWidth="0.5"/>
    <circle cx="160" cy="107" r="4" fill="#060d18" stroke="rgba(0,255,231,0.3)" strokeWidth="0.5"/>
    {/* Status lights */}
    <circle cx="76" cy="38" r="3" fill="#00ff88" filter="url(#glow2)"/>
    <circle cx="86" cy="38" r="3" fill="#ffd000" filter="url(#glow)"/>
    <circle cx="96" cy="38" r="3" fill="#ff003c" filter="url(#glow)"/>
  </svg>
);

// Typing
const Typing = ({texts}: {texts: string[]}) => {
  const [idx,setIdx]=useState(0);
  const [t,setT]=useState('');
  const [del,setDel]=useState(false);
  useEffect(()=>{
    const full=texts[idx];
    if(!del&&t===full){const tm=setTimeout(()=>setDel(true),2200);return()=>clearTimeout(tm);}
    if(del&&t===''){setDel(false);setIdx(p=>(p+1)%texts.length);return;}
    const tm=setTimeout(()=>setT(del?t.slice(0,-1):full.slice(0,t.length+1)),del?50:90);
    return()=>clearTimeout(tm);
  },[t,del,idx,texts]);
  return <span>{t}<span style={{animation:'blink2 1s step-end infinite',display:'inline-block'}}>_</span>
    <style>{`@keyframes blink2{0%,100%{opacity:1}50%{opacity:0}}`}</style></span>;
};

// Counter
const Cnt = ({target,suffix=''}: {target:number; suffix?: string}) => {
  const [n,setN]=useState(0);
  const r=useRef<HTMLSpanElement | null>(null);
  useEffect(()=>{
    const obs=new IntersectionObserver(([e])=>{
      if(e.isIntersecting){
        let s=0;const step=target/60;
        const tm=setInterval(()=>{s=Math.min(s+step,target);setN(Math.floor(s));if(s>=target)clearInterval(tm);},16);
        obs.disconnect();
      }
    });
    if(r.current)obs.observe(r.current);
    return()=>obs.disconnect();
  },[target]);
  return <span ref={r}>{n}{suffix}</span>;
};

// Skill
const Sk = ({name,pct}: {name:string; pct:number}) => {
  const [w,setW]=useState(0);
  const r=useRef<HTMLDivElement | null>(null);
  useEffect(()=>{
    const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting){setW(pct);obs.disconnect();}});
    if(r.current)obs.observe(r.current);
    return()=>obs.disconnect();
  },[pct]);
  return(
    <div className="ski" ref={r}>
      <div className="skrow"><span>{name}</span><span className="skpct">{pct}%</span></div>
      <div className="skbar"><div className="skfill" style={{width:`${w}%`}}/></div>
    </div>
  );
};

// Reveal
const useReveal=()=>{
  useEffect(()=>{
    const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('vis');})},{threshold:.08});
    document.querySelectorAll('.rev').forEach(el=>obs.observe(el));
    return()=>obs.disconnect();
  },[]);
};

export default function Portfolio() {
  const [loaded,setLoaded]=useState(false);
  const [prog,setProg]=useState(0);
  const [nav,setNav]=useState(false);
  const [mob,setMob]=useState(false);
  const [top,setTop]=useState(false);
  const [chat,setChat]=useState(false);
  const [ci,setCi]=useState('');
  const [msgs,setMsgs]=useState([{t:'b',m:"Hey! I'm Kishore's AI assistant 🤖 Ask me about his projects, skills, or how to hire him!"}]);
  const [admin,setAdmin]=useState(false);
  const chatR=useRef<HTMLDivElement | null>(null);
  useReveal();

  useEffect(()=>{setTimeout(()=>setLoaded(true),2000);},[]);
  useEffect(()=>{
    const h=()=>{
      setNav(window.scrollY>50);setTop(window.scrollY>400);
      const el=document.documentElement;
      setProg(window.scrollY/(el.scrollHeight-el.clientHeight)*100);
    };
    window.addEventListener('scroll',h);return()=>window.removeEventListener('scroll',h);
  },[]);
  useEffect(()=>{chatR.current?.scrollIntoView({behavior:'smooth'});},[msgs]);

  const go = (id: string) => {document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMob(false);};

  const send=()=>{
    if(!ci.trim())return;
    const q=ci.trim().toLowerCase();
    setMsgs(p=>[...p,{t:'u',m:ci}]);setCi('');
    let r="Ask me about Kishore's skills, projects, internship, or how to get in touch!";
    if(q.includes('project')||q.includes('robot'))r="Kishore built 3 major projects: 🦾 Smart Semi-Humanoid Robot (AI/OCR medicine delivery), 🤖 Semi-Humanoid Robot (ESP32 + RPi), and 🚗 Smart Campus Mobility Robot!";
    else if(q.includes('skill')||q.includes('tech'))r="Core skills: Python, Embedded C, ESP32, Raspberry Pi 5, ROS, OpenCV, CATIA, Power BI. He's a robotics + embedded systems specialist!";
    else if(q.includes('edu')||q.includes('college'))r="B.E. Mechatronics Engineering from Akshaya College of Engineering & Technology, Coimbatore. CGPA: 7.4/10 (Class of 2026) 🎓";
    else if(q.includes('intern'))r="Completed Integrated Robotics Internship at iHub Robotics Pvt. Ltd., Kochi (June–July 2025) — ROS, 3D Printing, Robotics Simulation & Automation! 🏭";
    else if(q.includes('contact')||q.includes('hire')||q.includes('email'))r="📧 akkishore831@gmail.com | 📞 +91 6383346724 | LinkedIn: kishore-a-a423a5330. He's open to GET roles!";
    else if(q.includes('cert'))r="6+ certifications: Embedded Systems & IoT (Enthu Tech), Power BI (CodeAlpha & Simplilearn), Universal Robo League, Learnathon 2024, iHub Internship Certificate! 📜";
    setTimeout(()=>setMsgs(p=>[...p,{t:'b',m:r}]),500);
  };

  const NAVS=['HOME','ABOUT','SKILLS','PROJECTS','INTERNSHIP','CERTIFICATIONS','RESUME','CONTACT','ADMIN'];
  const SKILLS={
    'PROGRAMMING':[{n:'Python',p:85},{n:'Embedded C',p:80},{n:'C++',p:70},{n:'Arduino IDE',p:82}],
    'EMBEDDED & ROBOTICS':[{n:'ESP32',p:88},{n:'Raspberry Pi 5',p:85},{n:'ROS',p:75},{n:'IoT Systems',p:80},{n:'Robotics',p:83}],
    'CAD & TOOLS':[{n:'CATIA',p:78},{n:'Cirkit Designer',p:80},{n:'Power BI',p:72},{n:'VS Code',p:90}],
    'SOFT SKILLS':[{n:'Communication',p:85},{n:'Teamwork',p:90},{n:'Problem Solving',p:88},{n:'Technical Writing',p:82}],
  };
  const PROJS=[
    {ico:'🦾',n:'01',title:'Smart Semi-Humanoid Robotic System',desc:'AI-based autonomous medicine delivery with OCR tablet segregation and real-time object detection using YOLO.',tags:['Raspberry Pi 5','ESP32','Python','OpenCV','OCR','YOLO','ROS','Arduino'],yr:'2024–25'},
    {ico:'🤖',n:'02',title:'Semi-Humanoid Robot',desc:'Wireless robotic control system with Wi-Fi/Bluetooth communication, UART/PWM control, and advanced automation.',tags:['ESP32','Raspberry Pi 5','Python','UART/PWM','Cirkit Designer'],yr:'2024'},
    {ico:'🚗',n:'03',title:'Smart Campus Mobility Robot',desc:'Energy-efficient autonomous campus mobility robot with sensor fusion, modular design, and reliable obstacle avoidance.',tags:['Microcontroller','LDR','PIR Sensors','Motor Drivers','Relay Modules'],yr:'2023'},
  ];
  const CERTS=[
    {i:'⚡',n:'Real-Time Embedded Systems & IoT',o:'Enthu Technology Solutions India Pvt Ltd'},
    {i:'📊',n:'Power BI Internship Program',o:'CodeAlpha'},
    {i:'🏆',n:'Universal Robo League – Innov8 / Robo Race',o:'Robomatic'},
    {i:'📈',n:'Power BI Data Modelling Basics',o:'Simplilearn SkillUP'},
    {i:'🎓',n:'Learnathon 2024 – 8 Courses Completed',o:'ICT Academy'},
    {i:'🤖',n:'Integrated Robotics Internship Certificate',o:'iHub Robotics Pvt. Ltd.'},
  ];
  const ADMIN_ITEMS=[
    {i:'📁',l:'Add Project'},{i:'📄',l:'Upload Resume'},{i:'🏅',l:'Add Certificate'},
    {i:'🏆',l:'Achievement'},{i:'⚡',l:'Edit Skills'},{i:'👤',l:'Update Photo'},
    {i:'📞',l:'Edit Contact'},{i:'🏭',l:'Add Internship'},
  ];

  return (
    <>
      <G/>
      {/* Loader */}
      <div className={`loader${loaded?' done':''}`}>
        <div style={{fontFamily:'Orbitron',fontSize:'1.4rem',fontWeight:900,color:'var(--c1)',letterSpacing:4,textShadow:'0 0 30px var(--c1)'}}>KISHORE A</div>
        <div className="lring"/>
        <div className="lprog"><div className="lpfill"/></div>
        <div className="ltxt">BOOTING PORTFOLIO...</div>
      </div>

      <div id="prog" style={{width:`${prog}%`}}/>

      {/* NAV */}
      <nav style={nav?{boxShadow:'0 4px 30px rgba(0,255,231,0.06)'}:{}}>
        <div className="nlogo" onClick={()=>go('hero')}>KA</div>
        <div className={`nlinks${mob?' open':''}`}>
          {NAVS.map(l=><div key={l} className="nl" onClick={()=>go(l.toLowerCase())}>{l}</div>)}
          <button className="ncv" onClick={()=>alert('Connect your PDF to enable download!')}>⬇ CV</button>
        </div>
        <button className="mbtn" onClick={()=>setMob(p=>!p)}>{mob?'✕':'☰'}</button>
      </nav>

      {/* Social */}
      <div className="sfloat">
        <a href="mailto:akkishore831@gmail.com" title="Email">✉</a>
        <a href="https://linkedin.com/in/kishore-a-a423a5330" target="_blank" rel="noreferrer" title="LinkedIn">in</a>
        <a href="https://github.com" target="_blank" rel="noreferrer" title="GitHub">⌥</a>
        <a href="tel:6383346724" title="Phone">☎</a>
      </div>

      {/* HERO */}
      <div id="hero" style={{position:'relative'}}>
        <div className="hbg"/><div className="grid2"/>
        {/* Particles */}
        <div style={{position:'absolute',inset:0,overflow:'hidden',pointerEvents:'none'}}>
          {Array.from({length:16},(_,i)=>(
            <div key={i} style={{
              position:'absolute',borderRadius:'50%',
              background:'radial-gradient(circle,rgba(0,255,231,.5),transparent)',
              width:`${2+Math.random()*3}px`,height:`${2+Math.random()*3}px`,
              left:`${Math.random()*100}%`,
              animation:`float2 ${10+Math.random()*12}s linear ${Math.random()*8}s infinite`,
            }}/>
          ))}
        </div>
        <style>{`@keyframes float2{0%{transform:translateY(100vh);opacity:0}10%{opacity:.5}90%{opacity:.1}100%{transform:translateY(-100px);opacity:0}}`}</style>
        <div className="hinner">
          <div>
            <div className="htag"><div className="hpulse"/><span>AVAILABLE FOR GET ROLES</span></div>
            <div className="hname"><span>KISHORE</span><span style={{WebkitTextFillColor:'transparent',background:'linear-gradient(135deg,var(--c1) 0%,var(--c3) 100%)',WebkitBackgroundClip:'text'}}>AKASH</span></div>
            <div className="htype">
              <span style={{color:'var(--dim)'}}>$ </span>
              <Typing texts={['Robotics Engineer','Embedded Developer','AI Systems Builder','Mechatronics Specialist','IoT Innovator']}/>
            </div>
            <p className="hsub">Graduate Mechatronics Engineer specializing in ESP32, Raspberry Pi 5, ROS, AI Automation & Autonomous Robotic Systems. Based in Tamil Nadu, India.</p>
            <div className="hbtns">
              <button className="bp" onClick={()=>go('contact')}>⚡ HIRE ME</button>
              <button className="bg" onClick={()=>go('projects')}>VIEW PROJECTS</button>
              <a href="https://linkedin.com/in/kishore-a-a423a5330" target="_blank" rel="noreferrer"><button className="bi">in</button></a>
              <a href="mailto:akkishore831@gmail.com"><button className="bi">✉</button></a>
            </div>
          </div>
          <div className="avatar-wrap">
            <div className="avatar-ring">
              <div className="robot-svg"><RobotAvatar/></div>
              <div className="scan-line"/>
              {[0,72,144,216,288].map((deg,i)=>(
                <div key={i} className="avatar-dot" style={{
                  top:`calc(50% + ${Math.sin(deg*Math.PI/180)*148}px)`,
                  left:`calc(50% + ${Math.cos(deg*Math.PI/180)*148}px)`,
                  transform:'translate(-50%,-50%)',
                  background:['#00ffe7','#0055ff','#bf00ff','#00ffe7','#ffd000'][i],
                  boxShadow:`0 0 10px ${'#00ffe7,#0055ff,#bf00ff,#00ffe7,#ffd000'.split(',')[i]}`,
                  animationDelay:`${i*.4}s`,
                }}/>
              ))}
            </div>
          </div>
        </div>
        {/* Stats bar */}
        <div className="stats-bar">
          {[['3+','PROJECTS'],['6+','CERTIFICATIONS'],['1','INTERNSHIP'],['7.4','CGPA']].map(([n,l])=>(
            <div key={l} className="stat-item">
              <div className="snum"><Cnt target={parseFloat(n)} suffix={n.includes('+')?('+'):''}/></div>
              <div className="slbl">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="sec">
        <div className="rev"><div className="stag">ABOUT ME</div><h2 className="stitle">Engineering <em>The Future</em></h2></div>
        <div className="agrid">
          <div className="card acard rev">
            <div className="atitle">// PROFESSIONAL SUMMARY</div>
            <p style={{color:'var(--dim)',lineHeight:1.85,marginBottom:'1.25rem',fontSize:'.9rem'}}>
              Mechatronics Engineering graduate with deep expertise in Robotics, Embedded Systems, CAD, ROS, and Automation. Skilled in ESP32, Raspberry Pi, Python, and CATIA with hands-on experience building smart robotic systems and autonomous projects.
            </p>
            <p style={{color:'var(--dim)',lineHeight:1.85,fontSize:'.9rem'}}>
              Passionate about bridging hardware and software through intelligent systems. Seeking a Graduate Engineer Trainee role to contribute to cutting-edge automotive and engineering solutions.
            </p>
            <div className="info-grid">
              {[['📍 LOCATION','Dharmapuri, TN, India'],['📧 EMAIL','akkishore831@gmail.com'],['📞 PHONE','+91 6383346724'],['🎓 STATUS','Graduate · Class of 2026']].map(([k,v])=>(
                <div key={k} className="iitem"><div className="ilbl">{k}</div><div className="ival">{v}</div></div>
              ))}
            </div>
          </div>
          <div className="card acard rev">
            <div className="atitle">// EDUCATION TIMELINE</div>
            <div className="edu-tl">
              {[
                {yr:'09/2022 – 05/2026',deg:'B.E. Mechatronics Engineering',sch:'Akshaya College of Engineering & Technology, Coimbatore',grd:'CGPA: 7.4 / 10.0'},
                {yr:'06/2020 – 05/2022',deg:'Higher Secondary (HSC)',sch:'Marutham Matric HSS, Morappur, Dharmapuri',grd:'Percentage: 53%'},
                {yr:'2019 – 2020',deg:'Secondary School (SSLC)',sch:'Marutham Matric HSS, Morappur, Dharmapuri',grd:'Percentage: 84%'},
              ].map((e,i)=>(
                <div key={i} className="edu-node">
                  <div className="eyr">{e.yr}</div>
                  <div className="edeg">{e.deg}</div>
                  <div className="esch">{e.sch}</div>
                  <div className="egrd">✦ {e.grd}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="sec" style={{background:'linear-gradient(180deg,transparent,rgba(0,85,255,.03),transparent)'}}>
        <div className="rev"><div className="stag">CAPABILITIES</div><h2 className="stitle">Skills & <em>Tech Stack</em></h2></div>
        <div className="skgrid">
          {Object.entries(SKILLS).map(([cat,items],i)=>(
            <div key={cat} className="card skcard rev">
              <div className="skcname">{['⌨️','🦾','🔧','💡'][i]} {cat}</div>
              {items.map(s=><Sk key={s.n} name={s.n} pct={s.p}/>)}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="sec">
        <div className="rev"><div className="stag">PORTFOLIO</div><h2 className="stitle">Featured <em>Projects</em></h2></div>
        <div className="pgrid">
          {PROJS.map((p,i)=>(
            <div key={i} className="card pcard rev">
              <div className="pimg">{p.ico}</div>
              <div className="pnum">PROJECT {p.n} · {p.yr}</div>
              <div className="ptitle">{p.title}</div>
              <div className="pdesc">{p.desc}</div>
              <div className="ttags">{p.tags.map(t=><span key={t} className="tt">{t}</span>)}</div>
              <div className="pbtns">
                <button className="pb pb1" onClick={()=>alert('GitHub link coming soon!')}>⌥ GITHUB</button>
                <button className="pb pb2" onClick={()=>alert('Demo coming soon!')}>▶ DEMO</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* INTERNSHIP */}
      <section id="internship" className="sec">
        <div className="rev"><div className="stag">EXPERIENCE</div><h2 className="stitle">Internship <em>Experience</em></h2></div>
        <div className="card icard rev">
          <div className="ibadge">✦ COMPLETED · VERIFIED</div>
          <div className="itop">
            <div>
              <div className="ititle">Integrated Robotics Internship</div>
              <div className="iorg">iHub Robotics Pvt. Ltd. · Kochi, Kerala</div>
            </div>
            <div className="idate">23 Jun – 12 Jul 2025<br/>Duration: 3 Weeks</div>
          </div>
          <p style={{color:'var(--dim)',lineHeight:1.8,fontSize:'.9rem',marginBottom:'1.25rem'}}>
            Completed an intensive hands-on robotics internship covering robot design using ROS (Robot Operating System), 3D Printing, robotics simulation, and automation systems. Gained practical exposure to mechatronic integration and real-world engineering challenges.
          </p>
          <div className="iskills">
            {['ROS','3D Printing','Robotics Simulation','Automation Systems','Mechatronic Integration','Robot Design'].map(s=>(
              <div key={s} className="iskill">{s}</div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTS */}
      <section id="certifications" className="sec" style={{background:'linear-gradient(180deg,transparent,rgba(191,0,255,.03),transparent)'}}>
        <div className="rev"><div className="stag">ACHIEVEMENTS</div><h2 className="stitle">Certifications & <em>Recognition</em></h2></div>
        <div className="cgrid">
          {CERTS.map((c,i)=>(
            <div key={i} className="card ccard rev">
              <div className="cico">{c.i}</div>
              <div style={{flex:1}}><div className="cname">{c.n}</div><div className="corg">{c.o}</div></div>
              <button className="cvfy" onClick={()=>alert('Verification portal coming soon!')}>VERIFY</button>
            </div>
          ))}
        </div>
      </section>

      {/* RESUME */}
      <section id="resume" className="sec">
        <div className="rev"><div className="stag">CURRICULUM VITAE</div><h2 className="stitle">My <em>Resume</em></h2></div>
        <div className="card rbox rev">
          <div style={{display:'flex',gap:'1rem',justifyContent:'center',flexWrap:'wrap'}}>
            <button className="bp" onClick={()=>alert('Upload your PDF to Firebase/Supabase and link it here!')}>⬇ DOWNLOAD PDF</button>
            <button className="bg" onClick={()=>window.print()}>🖨 PRINT</button>
          </div>
          <div className="rprev">
            <div style={{fontSize:'3.5rem'}}>📄</div>
            <div style={{fontFamily:'Orbitron',fontSize:'.85rem',color:'var(--c1)'}}>RESUME PREVIEW</div>
            <div style={{fontFamily:'Share Tech Mono',fontSize:'.7rem',color:'var(--dim)'}}>Upload your PDF to display a preview here</div>
            <div className="rinfo">
              {[['👤','Kishore A'],['📧','akkishore831@gmail.com'],['📞','+91 6383346724'],['🎓','B.E. Mechatronics · CGPA 7.4'],['🤖','3 Robotics Projects'],['🏭','iHub Internship · Kochi']].map(([ic,v])=>(
                <div key={v} className="ri"><span>{ic}</span><span>{v}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="sec">
        <div className="rev"><div className="stag">GET IN TOUCH</div><h2 className="stitle">Let's <em>Connect</em></h2></div>
        <div className="cogrid">
          <div className="colist rev">
            {[
              {i:'📧',l:'EMAIL',v:'akkishore831@gmail.com',h:'mailto:akkishore831@gmail.com'},
              {i:'📞',l:'PHONE',v:'+91 6383346724',h:'tel:6383346724'},
              {i:'💼',l:'LINKEDIN',v:'kishore-a-a423a5330',h:'https://linkedin.com/in/kishore-a-a423a5330'},
              {i:'⌥',l:'GITHUB',v:'github.com/kishore',h:'#'},
              {i:'💬',l:'WHATSAPP',v:'Chat on WhatsApp',h:'https://wa.me/916383346724'},
              {i:'📍',l:'LOCATION',v:'Dharmapuri, Tamil Nadu, India',h:'#'},
            ].map((c,i)=>(
              <a key={i} href={c.h} target="_blank" rel="noreferrer" className="coitem">
                <div className="coico">{c.i}</div>
                <div><div className="colbl">{c.l}</div><div className="coval">{c.v}</div></div>
              </a>
            ))}
          </div>
          <div className="card cform rev">
            <div className="atitle">// SEND A MESSAGE</div>
            {['NAME','EMAIL','SUBJECT'].map(f=>(
              <div key={f}><label className="flbl">{f}</label>
              <input className="finp" placeholder={f==='NAME'?'Your full name':f==='EMAIL'?'your@email.com':'Job opportunity / Collaboration'}/>
              </div>
            ))}
            <label className="flbl">MESSAGE</label>
            <textarea className="finp" placeholder="Tell me about your project or opportunity..."/>
            <button className="fsbmt" onClick={()=>alert('Message sent! Kishore will get back to you soon. 🚀')}>⚡ TRANSMIT MESSAGE</button>
          </div>
        </div>
      </section>

      {/* ADMIN */}
      <section id="admin" className="sec">
        <div className="rev"><div className="stag">ADMIN</div><h2 className="stitle">Admin <em>Panel</em></h2></div>
        {!admin?(
          <div className="rev" style={{textAlign:'center'}}>
            <div className="card" style={{display:'inline-block',padding:'2rem 2.5rem'}}>
              <div className="atitle" style={{textAlign:'center',marginBottom:'1.5rem'}}>🔐 ADMIN ACCESS</div>
              <div style={{display:'flex',flexDirection:'column',gap:'1rem',alignItems:'center'}}>
                <input type="password" placeholder="Enter admin password" className="finp" style={{width:260}}
                  onKeyDown={(e: { key: string }) => { if (e.key === 'Enter') setAdmin(true); }} />
                <button className="bp" onClick={()=>setAdmin(true)}>AUTHENTICATE</button>
                <div style={{fontFamily:'Share Tech Mono',fontSize:'.6rem',color:'var(--dim)'}}>Default: kishore@admin</div>
              </div>
            </div>
          </div>
        ):(
          <div className="rev">
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'1.5rem',flexWrap:'wrap',gap:'1rem'}}>
              <div className="ibadge">✅ AUTHENTICATED</div>
              <button className="bg" onClick={()=>setAdmin(false)}>LOGOUT</button>
            </div>
            <div className="adgrid">
              {ADMIN_ITEMS.map((a,i)=>(
                <div key={i} className="adcard" onClick={()=>alert(`${a.l}: Connect Firebase/Supabase to enable full CMS!`)}>
                  <div className="adico">{a.i}</div>
                  <div className="adlbl">{a.l}</div>
                  <div style={{fontFamily:'Share Tech Mono',fontSize:'.6rem',color:'var(--dim)',marginTop:'.4rem'}}>Click to manage</div>
                </div>
              ))}
            </div>
            <div style={{marginTop:'1.25rem',padding:'1rem 1.25rem',borderRadius:3,background:'rgba(0,255,231,.04)',border:'1px solid rgba(0,255,231,.1)',fontSize:'.82rem',color:'var(--dim)'}}>
              <strong style={{color:'var(--c1)'}}>💡 Setup:</strong> Connect Firebase or Supabase to enable full CMS — add/edit/delete projects, certs, skills, and upload your resume PDF.
            </div>
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer>
        <div className="fname">KISHORE A</div>
        <div style={{color:'var(--dim)',fontSize:'.82rem',marginBottom:'1rem'}}>Graduate Engineer Trainee · Mechatronics · Robotics · Embedded Systems</div>
        <div style={{display:'flex',gap:'.75rem',justifyContent:'center',marginBottom:'1rem'}}>
          {['✉','💼','⌥','💬'].map((ic,i)=>(
            <div key={i} style={{width:34,height:34,borderRadius:3,background:'var(--panel)',border:'1px solid rgba(0,255,231,.1)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',fontSize:'.85rem',color:'var(--dim)'}}>{ic}</div>
          ))}
        </div>
        <div style={{fontFamily:'Share Tech Mono',fontSize:'.65rem',color:'var(--dim)'}}>© 2025 Kishore A · Dharmapuri, Tamil Nadu, India</div>
      </footer>

      {/* Back to top */}
      <button className={`btop${top?' on':''}`} onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>↑</button>

      {/* Chatbot */}
      <button className="cbot-btn" onClick={()=>setChat(p=>!p)}>🤖</button>
      <div className={`cbot${chat?'':' hide'}`}>
        <div className="cbh">
          <div className="cbav">🤖</div>
          <div><div className="cbn">KISHORE.AI</div><div className="cbs">● ONLINE</div></div>
          <button onClick={()=>setChat(false)} style={{marginLeft:'auto',background:'none',border:'none',color:'var(--dim)',cursor:'pointer',fontSize:'1rem'}}>✕</button>
        </div>
        <div className="cbmsg">
          {msgs.map((m,i)=><div key={i} className={`cm ${m.t}`}>{m.m}</div>)}
          <div ref={chatR}/>
        </div>
        <div className="cbi2">
          <input value={ci} onChange={(e: { target: { value: string } }) => setCi(e.target.value)} placeholder="Ask about Kishore..."
            onKeyDown={(e: { key: string }) => { if (e.key === 'Enter') send(); }} />
          <button onClick={send}>➤</button>
        </div>
      </div>
    </>
  );
}
