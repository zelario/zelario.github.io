(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const a of i)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function n(i){const a={};return i.integrity&&(a.integrity=i.integrity),i.referrerPolicy&&(a.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?a.credentials="include":i.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(i){if(i.ep)return;i.ep=!0;const a=n(i);fetch(i.href,a)}})();const w=[{id:"cv-maxing",title:"CV Maxing",domain:"AI & software engineering",summary:"Compares your CV with a job posting, asks about what is missing, and writes an updated version from your answers.",detailNote:"AI agents read both documents and check how the CV relates to the role. You can answer or skip each question, then review the new CV and download it as PDF or Markdown.",interactionHint:"Switch between before and after to see the answer enter the CV.",url:"https://github.com/zelario/cv-maxing"},{id:"enzyme",title:"Enzymatic polyester degradation",domain:"Machine learning & bioinformatics",summary:"Which enzymes can break down plastic? Models that predict PET degradation from the protein sequence alone.",detailNote:"Trained on 634 sequences and tested on enzymes unlike the ones it learned from, the selected model reached a ROC-AUC of 0.94. Shown here is IsPETase, an enzyme that breaks down PET.",interactionHint:"Pick one of the three amino acids that cut the plastic to find it in the structure and in the sequence.",url:"https://github.com/zelario/enzymatic-polyester-degradation"},{id:"f1",title:"Formula 1 teammate analysis",domain:"Data science & telemetry",summary:"Two teammates, the same car, different lap times. Qualifying telemetry shows where the gap comes from.",detailNote:"Fernando Alonso and Lance Stroll in Q1 of the 2025 Japanese GP. Stroll was 0.934 s slower over the lap, and 0.25 s of that was lost at Spoon Curve.",interactionHint:"Drag the slider to follow the lap on the track and on the speed traces.",url:"https://github.com/zelario/f1-teammate-analysis"},{id:"deadlines",title:"Procedural deadline calculator",domain:"Legal tech & software engineering",summary:"Calculates deadlines in Portuguese civil cases and shows the law behind each step.",detailNote:"It covers 20 procedural acts and, when a fact is missing, it refuses to give a date instead of guessing. Built by a university team of ten, in collaboration with ByTheLaw.",interactionHint:"Compare a simple count with the date the law gives, in a normal and in an urgent case.",url:"https://bythelaw-deadline-calculator.vercel.app",linkLabel:"Open the calculator"}],ce=[{org:"Stokedge",role:"Software Developer and Data Analyst",period:"2026",description:"Developing software and analyzing data to support business decisions."},{org:"ByTheLaw",role:"Software Engineer Contributor",period:"2026",description:"Implemented legal rules and deadline-calculation logic for an automated procedural tool."}],de=[{degree:"MSc in Artificial Intelligence and Data Science",institution:"University of Coimbra",period:"2026 to 2028 (expected)",note:""},{degree:"BSc in Informatics Engineering",institution:"University of Coimbra",period:"2023 to 2026",note:"Grade: 16/20 (ECTS: A)"}],ue=[{label:"Programming languages",items:["Python","Java","C","C#","SQL","TypeScript"]},{label:"AI & data",items:["Pandas","NumPy","Scikit-learn","PyTorch","Matplotlib","Seaborn","LLMs","AI Agents","PostgreSQL"]},{label:"Tools & infrastructure",items:["Git","Docker","Azure","Jira","GitHub CI/CD","Postman"]}],fe=[{name:"Data Scientist Associate",issuer:"DataCamp",year:"2026"},{name:"Data Analyst Associate",issuer:"DataCamp",year:"2026"}],Q={hackathons:["ShiftHappens, 2025","RESET, 2025","RESET, 2024"],languages:["Portuguese (Native)","English (C2, British Council Certificate)"]},$={email:"josegaspamado@gmail.com",github:"https://github.com/zelario",linkedin:"https://www.linkedin.com/in/jose-gaspar-amado/",location:"Coimbra, Portugal"};function y(e){const t=document.createElement("template");return t.innerHTML=e.trim(),t.content.firstElementChild}function s(e,t){const n=e.querySelector(t);if(!n)throw new Error(`Element not found: ${t}`);return n}function x(e,t){for(const[n,o]of Object.entries(t))e.setAttribute(n,String(o))}const J=[{id:"work",label:"Work"},{id:"about",label:"About"},{id:"contact",label:"Contact"}],pe={"cv-maxing":"CV Maxing",enzyme:"Enzymes",f1:"F1",deadlines:"Deadlines"},he=w.map(e=>({id:e.id,label:pe[e.id]}));function me(e){const t=y(`
    <nav class="glass-nav liquid-glass">
      <span class="indicator" aria-hidden="true"></span>
    </nav>
  `);let n=null,o=0,i=[],a=null,l=0,r=!1;function d(c){const p=i.length-1,h=Math.max(0,Math.min(p,c));n?h!==o&&e.onSelectProject(w[h].id):e.onSelectSection(J[h].id)}function f(c){for(const p of i)p.remove();i=c.map((p,h)=>{const v=y(`
        <button type="button" class="nav-item"><span>${p.label}</span></button>
      `);return v.addEventListener("click",()=>{r||d(h)}),v}),t.append(...i)}function m(c){const p=c.openProjectId!==null,h=p?he:J;p!==n&&(n=p,f(h),t.classList.toggle("is-project-mode",n),t.setAttribute("aria-label",n?"Switch open project":"Primary navigation"));const v=c.openProjectId??c.activeSection;o=h.findIndex(b=>b.id===v),i.forEach((b,le)=>{le===o?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current")}),t.classList.toggle("liquid-glass-dark",c.isOnDarkSurface),t.style.setProperty("--count",String(h.length)),t.style.setProperty("--at",String(o))}function u(c){const p=t.getBoundingClientRect(),h=Math.max(1,p.width-10),v=c.clientX-p.left-5,b=Math.floor(v/h*i.length);b!==o&&d(b)}function k(){a=null,window.setTimeout(()=>r=!1,0)}return t.addEventListener("pointerdown",c=>{c.button===0&&(a=c.pointerId,l=c.clientX,r=!1)}),t.addEventListener("pointermove",c=>{if(a!==null){if(c.buttons===0){a=null;return}!r&&Math.abs(c.clientX-l)>6&&(r=!0,t.setPointerCapture(a)),r&&u(c)}}),t.addEventListener("pointerup",k),t.addEventListener("pointercancel",k),{element:t,update:m}}const ge=""+new URL("portrait-D8NWS5tD.webp",import.meta.url).href;function A(e,t){return`
    <div class="disclosure">
      <button type="button" class="disclosure-trigger" aria-expanded="false">
        <span class="trigger-title">${e}</span>
        <span class="trigger-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 5v14M5 12h14"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
            />
          </svg>
        </span>
      </button>
      <div class="disclosure-body" aria-hidden="true">
        <div class="disclosure-inner">
          <div class="disclosure-content">${t}</div>
        </div>
      </div>
    </div>
  `}function be(e){for(const t of e.querySelectorAll(".disclosure")){const n=s(t,".disclosure-trigger"),o=s(t,".disclosure-body");n.addEventListener("click",()=>{const i=t.classList.toggle("is-open");n.setAttribute("aria-expanded",String(i)),o.setAttribute("aria-hidden",String(!i))})}}function H(e,t,n){const o=y('<div class="visual-controls"></div>');for(const i of e){const a=y(`<button type="button" class="control-chip">${i.label}</button>`);a.classList.toggle("is-active",i.id===t),a.addEventListener("click",()=>{var l;(l=o.querySelector(".is-active"))==null||l.classList.remove("is-active"),a.classList.add("is-active"),n(i.id)}),o.append(a)}return o}const ye=`
  <svg
    viewBox="240 -20 740 710"
    role="img"
    aria-label="A CV next to a job posting that asks for Docker. CV Maxing asks the candidate about it and adds the answer to the CV."
  >
    <!-- Job posting -->
    <g transform="translate(610 120) rotate(8)">
      <rect width="290" height="410" rx="20" fill="#e5e5ea" />
      <path
        d="M30 48h130M30 82h220M30 98h200M30 160h220M30 176h220M30 192h170M30 260h220M30 276h195M30 292h210"
        stroke="#aeaeb2"
        stroke-width="5"
        stroke-linecap="round"
      />
      <rect x="150" y="112" width="102" height="34" rx="10" fill="#ffffff" />
      <text x="164" y="135" fill="#1d1d1f" font-size="21" font-weight="600">Docker</text>
    </g>

    <!-- Candidate CV -->
    <g transform="translate(355 72) rotate(-6 180 260)">
      <rect
        width="355"
        height="505"
        rx="22"
        fill="#ffffff"
        stroke="#e5e5ea"
        stroke-width="2"
      />
      <text x="36" y="95" fill="#1d1d1f" font-size="62" font-weight="700">CV.</text>
      <path d="M38 126h279" stroke="#e5e5ea" stroke-width="2" />
      <g fill="#1d1d1f" font-size="16" font-weight="600">
        <text x="38" y="162">Skills</text>
        <text x="38" y="262">Experience</text>
        <text x="38" y="397">Education</text>
      </g>
      <path
        d="M38 180h241M38 282h160M38 300h266M38 313h230M38 326h250M38 352h263M38 365h218M38 417h220M38 430h167"
        stroke="#d1d1d6"
        stroke-width="4"
        stroke-linecap="round"
      />
      <g class="cv-addition">
        <rect x="32" y="194" width="290" height="36" rx="10" fill="#e8f1ff" />
        <text x="42" y="218" fill="#0055b8" font-size="18" font-weight="500">Docker, used in two projects</text>
      </g>
    </g>

    <!-- Question and answer -->
    <g font-size="21">
      <rect x="586" y="474" width="338" height="94" rx="20" fill="#1d1d1f" />
      <text x="610" y="514" fill="#f5f5f7">The job asks for Docker.</text>
      <text x="610" y="544" fill="#f5f5f7">Have you used it?</text>
      <g class="cv-reply">
        <rect
          x="660"
          y="580"
          width="264"
          height="56"
          rx="20"
          fill="#ffffff"
          stroke="#d8d8de"
          stroke-width="2"
        />
        <text x="684" y="615" fill="#1d1d1f" font-weight="500">Yes, in two projects.</text>
      </g>
    </g>
  </svg>
`,ve=[{id:"before",label:"Before the answer"},{id:"after",label:"After the answer"}];function we(e,t){if(e.innerHTML=ye,!t)return;const n=s(e,".cv-addition"),o=s(e,".cv-reply"),i=H(ve,"after",a=>{const l=a==="before";n.classList.toggle("is-hidden",l),o.classList.toggle("is-hidden",l)});e.append(i)}const D=Array.from({length:35},(e,t)=>t),ke=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],I=4,xe=7,X={first:15,last:27},Se=10,Y=[{id:"simple",label:"Just add 10 days",firstDay:5,pausesInHolidays:!1,deadlineDay:14,result:"21 December",reason:"The simple count, which is wrong."},{id:"normal",label:"Normal case",firstDay:8,pausesInHolidays:!0,deadlineDay:30,result:"6 January",reason:"Court holidays pause the count."},{id:"urgent",label:"Urgent case",firstDay:8,pausesInHolidays:!1,deadlineDay:21,result:"28 December",reason:"No pause, but courts are closed on the 24th."}];function ee(e){return e>=X.first&&e<=X.last}function Ae(e){return e<25?e+7:e-24}function $e(e){return D.filter(n=>{const o=e.pausesInHolidays&&ee(n);return n>=e.firstDay&&!o}).slice(0,Se)}function Le(e,t,n){const o=t.id==="simple";if(e===t.deadlineDay)return{fill:o?"#6e6e73":"#2c6e6e",numberColor:"#ffffff",numberWeight:700,note:"due",noteColor:"#ffffff"};if(n.includes(e))return{fill:o?"#e5e5ea":"#cfe8e7",numberColor:"#1d1d1f",numberWeight:500,note:String(n.indexOf(e)+1),noteColor:o?"#5f5f64":"#235a5a"};let i="";return e===I&&(i="sent"),e===xe&&!o&&(i="notified"),{fill:ee(e)?"#f2f2f5":"#ffffff",numberColor:e===I?"#1d1d1f":"#6e6e73",numberWeight:500,note:i,noteColor:"#5f5f64"}}function Me(e,t){return`<text x="${108+t*114}" y="142">${e}</text>`}function Pe(e){const t=55+e%7*114,n=162+Math.floor(e/7)*124;return`
    <g data-day="${e}" transform="translate(${t} ${n})" text-anchor="middle">
      <rect
        width="106"
        height="116"
        rx="24"
        stroke="${e===I?"#1d1d1f":"transparent"}"
        stroke-width="2.5"
      />
      <text class="day-number" x="53" y="58" font-size="34">${Ae(e)}</text>
      <text class="day-note" x="53" y="92" font-size="21"></text>
    </g>
  `}function Ce(e,t){e.innerHTML=`
    <svg viewBox="0 20 900 900" role="img">
      <text x="55" y="72" fill="#6e6e73" font-size="27">Sent on 11 December, 10 days to reply</text>
      <g fill="#6e6e73" font-size="21" text-anchor="middle">
        ${ke.map(Me).join("")}
      </g>
      ${D.map(Pe).join("")}
      <text x="55" y="850" font-size="27">
        <tspan class="deadline-result" font-weight="600"></tspan>
        <tspan class="deadline-reason" fill="#6e6e73"></tspan>
      </text>
    </svg>
  `;function n(o){const i=Y.find(r=>r.id===o),a=$e(i);for(const r of D){const d=s(e,`[data-day="${r}"]`),f=s(d,".day-number"),m=s(d,".day-note"),u=Le(r,i,a);s(d,"rect").setAttribute("fill",u.fill),x(f,{fill:u.numberColor,"font-weight":u.numberWeight}),m.setAttribute("fill",u.noteColor),m.textContent=u.note}const l=s(e,".deadline-result");l.setAttribute("fill",o==="simple"?"#1d1d1f":"#2c6e6e"),l.textContent=`${i.result}.`,s(e,".deadline-reason").textContent=i.reason,s(e,"svg").setAttribute("aria-label",`Calendar from 7 December to 10 January. A 10-day term sent on 11 December ends on ${i.result}. ${i.reason}`)}n("normal"),t&&e.append(H(Y,"normal",n))}const Te=""+new URL("ispetase-Dm-mYMWh.svg",import.meta.url).href,Ee="M55 714 59 712 62 708 66 705 69 702 73 700 76 698 80 696 83 695 87 693 90 691 94 690 97 689 101 688 104 686 108 685 112 685 115 684 119 684 122 683 126 683 129 682 133 682 136 681 140 682 143 685 147 686 150 700 154 723 157 738 161 756 164 771 168 780 172 788 175 782 179 772 182 767 186 756 189 749 193 743 196 741 200 735 203 731 207 731 210 732 214 738 217 744 221 749 225 751 228 746 232 744 235 739 239 741 242 746 246 750 249 748 253 744 256 742 260 752 263 766 267 769 270 775 274 769 278 762 281 754 285 747 288 743 292 740 295 739 299 736 302 734 306 734 309 729 313 726 316 723 320 720 323 718 327 715 330 714 334 712 338 711 341 709 345 708 348 707 352 707 355 707 359 707 362 714 366 721 369 726 373 731 376 734 380 765 383 798 387 815 391 811 394 794 398 781 401 768 405 758 408 750 412 743 415 738 419 734 422 728 426 725 429 724 433 724 436 724 440 758 444 800 447 841 451 860 454 851 458 829 461 805 465 788 468 774 472 764 475 753 479 746 482 741 486 737 489 733 493 733 497 731 500 723 504 721 507 717 511 715 514 712 518 710 521 709 525 708 528 707 532 707 535 706 539 705 542 704 546 703 549 702 553 702 557 701 560 705 564 709 567 719 571 729 574 742 578 750 581 748 585 755 588 765 592 778 595 790 599 786 602 774 606 766 610 757 613 750 617 742 620 736 624 731 627 726 631 722 634 719 638 716 641 714 645 712 648 710 652 709 655 707 659 706 663 705 666 705 670 703 673 702 677 702 680 701 684 700 687 699 691 699 694 699 698 698 701 697 705 697 708 697 712 696 715 696 719 696 723 696 726 697 730 697 733 697 737 700 740 700 744 701 747 701 751 701 754 701 758 701 761 700 765 700 768 702 772 702 776 721 779 770 783 808 786 836 790 850 793 836 797 837 800 821 804 799 807 783 811 770 814 761 818 755 821 748 825 742 829 736 832 731 836 727 839 722 843 719",De="M55 716 59 712 62 710 66 707 69 704 73 701 76 701 80 698 83 696 87 694 90 692 94 692 97 690 101 689 104 688 108 687 112 686 115 686 119 686 122 685 126 684 129 683 133 683 136 682 140 684 143 688 147 691 150 696 154 708 157 740 161 758 164 776 168 787 172 788 175 784 179 774 182 764 186 757 189 751 193 744 196 738 200 734 203 732 207 735 210 736 214 737 217 738 221 747 225 750 228 748 232 745 235 740 239 744 242 756 246 756 249 751 253 746 256 744 260 752 263 760 267 768 270 774 274 772 278 766 281 756 285 751 288 745 292 746 295 745 299 742 302 739 306 736 309 733 313 729 316 727 320 723 323 721 327 720 330 719 334 716 338 714 341 712 345 710 348 709 352 707 355 707 359 707 362 714 366 726 369 736 373 735 376 734 380 754 383 786 387 809 391 817 394 803 398 788 401 772 405 763 408 754 412 746 415 740 419 735 422 731 426 727 429 725 433 724 436 726 440 749 444 793 447 828 451 853 454 860 458 837 461 814 465 794 468 781 472 767 475 758 479 750 482 744 486 739 489 736 493 731 497 728 500 725 504 723 507 720 511 717 514 714 518 712 521 710 525 709 528 708 532 707 535 706 539 705 542 704 546 703 549 702 553 702 557 701 560 700 564 699 567 707 571 729 574 743 578 751 581 750 585 752 588 764 592 781 595 792 599 794 602 788 606 777 610 767 613 758 617 750 620 743 624 738 627 733 631 727 634 725 638 722 641 718 645 715 648 715 652 713 655 711 659 710 663 708 666 707 670 706 673 705 677 704 680 702 684 702 687 701 691 700 694 700 698 699 701 698 705 698 708 698 712 697 715 698 719 698 723 697 726 697 730 698 733 699 737 700 740 700 744 701 747 701 751 701 754 702 758 702 761 702 765 701 768 701 772 701 776 702 779 726 783 771 786 815 790 838 793 845 797 837 800 840 804 825 807 800 811 784 814 770 818 762 821 754 825 746 829 741 832 736 836 731 839 726 843 723",Ie="M719.0 358.8 765.9 415.3 820.7 482.5 825.8 489.6 828.6 497.0 830.0 503.7 829.9 510.2 829.1 515.3 822.7 535.0 819.6 540.2 815.2 544.1 811.5 546.2 804.8 547.9 798.7 547.7 792.1 545.4 785.8 540.5 779.5 530.9 747.2 481.3 741.0 476.1 735.8 474.4 727.8 473.0 711.1 472.9 702.7 470.5 696.7 466.3 692.2 460.8 690.1 455.5 682.6 426.9 679.4 419.5 674.4 413.2 668.6 409.0 661.2 405.5 653.7 404.1 634.3 403.8 625.3 402.1 619.1 399.2 612.8 394.2 608.1 387.4 605.2 380.4 603.9 373.8 604.0 367.5 605.2 362.2 614.7 336.1 616.2 330.8 616.4 323.8 615.4 319.2 612.9 312.5 609.1 306.8 602.0 301.7 593.2 297.0 582.9 291.8 573.8 288.1 567.0 286.2 557.4 284.6 546.6 284.5 538.1 284.8 531.0 286.7 525.2 289.2 516.2 293.0 506.8 298.3 495.9 307.2 487.4 316.2 451.8 359.4 449.9 361.9 444.2 363.3 392.1 368.0 388.8 367.5 385.2 365.1 383.7 361.0 383.1 357.6 375.2 325.0 364.6 263.8 362.6 252.6 362.1 246.9 362.7 241.0 363.8 235.0 366.2 228.7 368.9 222.4 377.3 203.1 378.2 200.2 377.6 197.4 376.0 194.9 373.3 193.1 370.1 192.1 367.1 192.3 363.6 194.6 360.8 198.8 348.5 220.0 338.5 236.0 332.0 245.4 326.6 251.7 322.0 255.6 314.0 261.9 305.7 266.4 296.9 269.0 281.6 271.3 267.2 271.9 256.3 271.1 243.3 268.2 229.1 264.2 213.2 258.3 203.1 253.6 194.3 248.3 186.2 242.2 177.6 234.5 168.7 224.7 162.9 216.1 157.6 206.7 144.6 172.1 137.6 156.9 134.1 150.9 129.3 146.4 123.0 143.5 115.4 142.1 106.4 142.3 98.1 143.5 89.9 145.4 82.0 148.6 75.4 153.6 71.5 159.9 70.0 166.0 70.5 173.8 72.2 179.6 74.8 185.4 79.2 190.2 88.0 198.4 98.9 207.5 109.6 216.9 123.1 227.1 138.6 237.7 154.4 247.6 172.2 256.0 188.0 264.1 204.3 270.3 230.7 279.5 259.7 290.8 294.9 303.1 329.8 314.2 354.0 322.5 385.2 334.4 392.3 336.3 399.4 336.5 407.0 335.0 414.3 333.0 427.5 327.9 439.6 321.9 449.8 315.6 460.3 307.4 480.0 288.9 507.0 263.8 514.5 257.6 519.8 253.8 524.7 250.6 528.2 248.5 530.1 248.4 532.5 249.4 538.6 254.8 543.0 258.5 546.6 259.5 549.9 258.9 553.9 256.2 560.4 250.3 567.7 245.1 575.9 241.6 585.8 240.8 595.1 241.3 605.0 243.3 614.8 247.2 623.2 251.2 633.6 258.3 643.0 267.0 652.7 277.8 719.0 358.8Z",je="M145.1 173.5 141.9 166.4 138.7 159.2 135.0 152.4 129.6 146.7 122.6 143.5 114.9 142.1 107.1 142.3 99.3 143.4 91.7 145.0 84.4 147.6 77.8 151.8 72.9 157.7 70.3 165.0 70.4 172.8 72.5 180.2 76.3 187.0 81.7 192.6 87.4 197.9 93.4 203.0 99.4 208.0 105.3 213.1",Ne="NFPRASRLMQAAVLGGLMAVSAAATAQTNPYARGPNPTAASLEASAGPFTVRSFTVSRPSGYGAGTVYYPTNAGGTVGAIAIVPGYTARQSSIKWWGPRLASHGFVVITIDTNSTLDQPSSRSSQQMAALRQVASLNGTSSSPIYGKVDTARMGVMGWSMGGGGSLISAANNPSLKAAAPQAPWDSSTNFSSVTVPTLIFACENDSIAPVNSSALPIYDSMSRNAKQFLEINGGSHSCANSGNSNQALIGKKGVAWMKRFMDNDTRYSTFACENPNSTRVSDFRTANCS",j=42,M=[{id:"S",label:"Ser160",position:158,x:400,y:454},{id:"D",label:"Asp206",position:204,x:435,y:347},{id:"H",label:"His237",position:235,x:369,y:331}],ze=[{id:"all",label:"All three"},...M];function Ve(e){return`
    <g class="residue-node" data-residue="${e.id}">
      <circle
        class="residue-halo"
        cx="${e.x}"
        cy="${e.y}"
        r="29"
        fill="rgba(48, 209, 88, 0.24)"
      />
      <circle
        class="residue-dot"
        cx="${e.x}"
        cy="${e.y}"
        r="17"
        stroke="#ffffff"
        stroke-width="4"
      />
      <text
        x="${e.x}"
        y="${e.y+7}"
        fill="#1d1d1f"
        font-family="monospace"
        font-size="21"
        font-weight="700"
        text-anchor="middle"
      >${e.id}</text>
    </g>
  `}function Ge(e,t){const n=44+t%j*18.2,o=M.find(a=>a.position===t),i=o?`data-amino-acid="${o.id}" font-weight="700"`:"";return`<tspan x="${n}" ${i}>${e}</tspan>`}function He(){const e=Ne.split("").map(Ge),t=[];for(let n=0;n<e.length;n+=j){const o=728+t.length*29,i=e.slice(n,n+j).join("");t.push(`<text y="${o}" fill="#1d1d1f">${i}</text>`)}return t.join("")}function Oe(e,t){e.innerHTML=`
    <svg
      viewBox="-12 45 860 925"
      role="img"
      aria-label="Structure of the IsPETase enzyme above its amino acid sequence, with the three catalytic residues marked in both"
    >
      <image href="${Te}" x="118" y="60" width="600" height="600" />
      ${M.map(Ve).join("")}
      <!-- Amino acid sequence as read by the model -->
      <g font-family="monospace" font-size="21">${He()}</g>
      <text x="44" y="952" fill="#6e6e73" font-size="27">IsPETase. The three marked amino acids cut the plastic.</text>
    </svg>
  `;function n(o){for(const{id:i}of M){const a=o==="all"||o===i,l=s(e,`[data-residue="${i}"]`),r=s(l,".residue-halo"),d=s(l,".residue-dot"),f=s(e,`[data-amino-acid="${i}"]`);l.classList.toggle("is-dim",!a),r.setAttribute("visibility",o===i?"visible":"hidden"),d.setAttribute("fill",a?"#30d158":"#d1d1d6"),x(f,{fill:a?"#1a7f37":"#1d1d1f","text-decoration":a?"underline":"none"})}}n("all"),t&&e.append(H(ze,"all",n))}const N=68,z=55,Re=843,qe=795.8,Fe=.035,K={startX:562,endX:621},Be=`
  <line
    class="trace-line"
    y1="665"
    y2="885"
    stroke="#1d1d1f"
    stroke-width="2"
    stroke-dasharray="4 4"
  />
  <circle class="trace-handle" cy="665" r="5.5" fill="#1d1d1f" />
  <circle
    class="track-marker"
    r="13"
    fill="#1d1d1f"
    stroke="#ffffff"
    stroke-width="5"
  />
`;function We(e){return`
    <svg
      viewBox="0 20 900 960"
      role="img"
      aria-label="Suzuka circuit and the speed traces of Alonso and Stroll in 2025 qualifying. Stroll loses 0.25 seconds at Spoon Curve."
    >
      <path
        class="track-outline"
        d="${Ie}"
        fill="none"
        stroke="#aeaeb2"
        stroke-width="4"
        stroke-linejoin="round"
      />
      <path
        class="spoon-curve"
        d="${je}"
        fill="none"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <text class="spoon-label" x="55" y="440" font-size="27">Stroll loses 0.25 s at Spoon</text>
      <rect class="spoon-zone" x="562" y="670" width="59" height="210" rx="8" />
      <path
        d="${De}"
        stroke="#6e6e73"
        stroke-width="2.5"
        fill="none"
        stroke-dasharray="6 4"
      />
      <path
        d="${Ee}"
        stroke="#e07b00"
        stroke-width="2.75"
        fill="none"
      />
      ${e?Be:""}
      <g font-size="27">
        <text x="55" y="72" fill="#6e6e73">Suzuka, qualifying 2025</text>
        <text x="55" y="935" fill="#a85400" font-weight="500">Alonso 1:28.337</text>
        <text x="845" y="935" fill="#6e6e73" text-anchor="end">Stroll 1:29.271</text>
      </g>
    </svg>
  `}const Qe=`
  <div class="visual-controls scrubber-bar">
    <label class="scrubber-label" for="f1-lap-scrubber">
      <span>Lap distance</span>
      <strong></strong>
    </label>
    <input
      id="f1-lap-scrubber"
      type="range"
      min="0"
      max="100"
      value="${N}"
    />
  </div>
`;function U(e){return z+e/100*(Re-z)}function _(e){return e>=K.startX&&e<=K.endX}function Je(e,t){e.innerHTML=We(t);function n(u){x(s(e,".spoon-curve"),{stroke:u?"#ff9f0a":"#1d1d1f","stroke-width":u?10:7.5}),x(s(e,".spoon-label"),{fill:u?"#a85400":"#1d1d1f","font-weight":u?600:400}),x(s(e,".spoon-zone"),{fill:u?"rgba(255, 159, 10, 0.2)":"rgba(0, 0, 0, 0.05)"})}if(n(_(U(N))),!t)return;const o=s(e,".track-outline"),i=s(e,".trace-line"),a=s(e,".trace-handle"),l=s(e,".track-marker"),r=y(Qe),d=s(r,"strong"),f=s(r,"input");e.append(r);function m(u){const k=U(u);x(i,{x1:k,x2:k}),x(a,{cx:k});const p=((k-z)/qe-Fe+1)%1,h=o.getTotalLength(),v=o.getPointAtLength(p*h);x(l,{cx:v.x,cy:v.y});const b=_(k);n(b),d.textContent=b?"Spoon Curve (−0.25 s)":`${u}%`}f.addEventListener("input",()=>m(f.valueAsNumber)),m(N)}const Xe={"cv-maxing":we,enzyme:Oe,f1:Je,deadlines:Ce};function te(e,t,n=!1){const o=y('<div class="visual-frame visual-light"></div>');o.classList.toggle("is-interactive",n),e.append(o),Xe[t](o,n)}function T(e){return`<div class="entry-list">${e.map(n=>`
      <div class="entry-item">
        <div class="entry-top">
          <strong>${n.title}</strong>
          <span class="entry-period">${n.period}</span>
        </div>
        <p class="entry-role">${n.subtitle}</p>
        ${n.description?`<p class="entry-desc">${n.description}</p>`:""}
      </div>
    `).join("")}</div>`}function Ye(){return`<div class="tech-groups">${ue.map(t=>{const n=t.items.map(o=>`<span class="tech-chip">${o}</span>`);return`
      <div class="tech-group">
        <h4>${t.label}</h4>
        <div class="chip-list">${n.join("")}</div>
      </div>
    `}).join("")}</div>`}function Z(e,t){const n=t.map(o=>`<li>${o}</li>`);return`
    <div>
      <h4>${e}</h4>
      <ul class="plain-list">${n.join("")}</ul>
    </div>
  `}function Ke(e){return`
    <article class="project-item" data-project-id="${e.id}">
      <button
        type="button"
        id="project-${e.id}"
        class="project-stage"
        aria-label="Open ${e.title}"
      >
        <div class="stage-inner"></div>
      </button>
      <div class="project-meta">
        <span class="project-domain">${e.domain}</span>
        <h3>
          <button type="button" class="project-title-button" tabindex="-1">
            ${e.title}
          </button>
        </h3>
        <p class="project-summary">${e.summary}</p>
      </div>
    </article>
  `}function Ue(){return`
    <header class="band band-white hero-band" id="top">
      <div class="container hero">
        <h1>José<br />Amado</h1>
        <img
          class="hero-portrait"
          src="${ge}"
          alt="Portrait of José Amado"
          width="1200"
          height="1130"
        />
      </div>
    </header>
  `}function _e(){return`
    <section
      class="band band-subtle work-band"
      id="work"
      aria-labelledby="work-title"
    >
      <div class="container">
        <h2 class="work-title" id="work-title">Selected work</h2>
        <div class="project-grid">
          ${w.map(Ke).join("")}
        </div>
      </div>
    </section>
  `}function Ze(){const e=ce.map(i=>({title:i.org,period:i.period,subtitle:i.role,description:i.description})),t=de.map(i=>({title:i.degree,period:i.period,subtitle:i.institution,description:i.note})),n=fe.map(i=>({title:i.name,period:i.year,subtitle:i.issuer})),o=`
    <div class="other-grid">
      ${Z("Hackathons",Q.hackathons)}
      ${Z("Languages",Q.languages)}
    </div>
  `;return`
    <section
      class="band band-white about-band"
      id="about"
      aria-labelledby="about-title"
    >
      <div class="container about-layout">
        <div class="about-intro-col">
          <h2 id="about-title">About</h2>
          <p class="about-headline">
            Informatics Engineer specializing in Artificial Intelligence and
            Data Science.
          </p>
          <p class="about-bio">
            I'm from Coimbra, Portugal. Away from the keyboard, I'm usually at
            the gym or listening to music, and often both. I also love films and
            video games.
          </p>
        </div>
        <div class="about-panels">
          ${A("Experience",T(e))}
          ${A("Education",T(t))}
          ${A("Technologies",Ye())}
          ${A("Certifications",T(n))}
          ${A("Others",o)}
        </div>
      </div>
    </section>
  `}function et(){return`
    <section
      class="band band-obsidian contact-band"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div class="container contact-inner">
        <div class="contact-copy">
          <h2 id="contact-title">Get in touch.</h2>
        </div>
        <div class="contact-actions">
          <button
            type="button"
            class="btn-sleek btn-quiet-inverse copy-email-button"
            title="Copy ${$.email}"
          >
            <span class="email-label" aria-live="polite">
              <span class="email-label-idle" aria-hidden="false">Email</span>
              <span class="email-label-copied" aria-hidden="true">Copied</span>
            </span>
          </button>
          <a
            class="btn-sleek btn-quiet-inverse"
            href="${$.github}"
            target="_blank"
            rel="noreferrer"
          >GitHub</a>
          <a
            class="btn-sleek btn-quiet-inverse"
            href="${$.linkedin}"
            target="_blank"
            rel="noreferrer"
          >LinkedIn</a>
        </div>
      </div>
      <div class="container">
        <footer class="site-footer">
          <a href="#top">José Amado</a>
          <span>Coimbra, PT</span>
          <span>2026</span>
        </footer>
      </div>
    </section>
  `}function tt(e){const t=s(e,".copy-email-button"),n=s(t,".email-label-idle"),o=s(t,".email-label-copied");let i;function a(l){n.setAttribute("aria-hidden",String(l)),o.setAttribute("aria-hidden",String(!l))}t.addEventListener("click",async()=>{try{await navigator.clipboard.writeText($.email),a(!0),window.clearTimeout(i),i=window.setTimeout(()=>a(!1),2200)}catch{window.location.href=`mailto:${$.email}`}})}function nt(e){const t=y(`
    <main>
      ${Ue()}
      ${_e()}
      ${Ze()}
      ${et()}
    </main>
  `);for(const n of w){const o=s(t,`[data-project-id="${n.id}"]`);te(s(o,".stage-inner"),n.id);for(const i of o.querySelectorAll("button"))i.addEventListener("click",()=>e(n.id))}return be(t),tt(t),t}function it(e){return`
    <div class="inspector-shell">
      <div class="inspector-stage">
        <div class="stage-card"></div>
        <p class="inspector-hint">${e.interactionHint}</p>
      </div>
      <div class="inspector-copy">
        <p class="inspector-domain">${e.domain}</p>
        <h2 id="inspector-title" tabindex="-1">${e.title}</h2>
        <p class="inspector-summary">${e.summary}</p>
        <p class="inspector-detail">${e.detailNote}</p>
        <div class="inspector-actions">
          <a
            class="btn-sleek btn-dark"
            href="${e.url}"
            target="_blank"
            rel="noreferrer"
          >${e.linkLabel??"Open on GitHub"}</a>
        </div>
      </div>
    </div>
  `}function ot(e){const t=y(`
    <div
      class="inspector-backdrop"
      role="dialog"
      aria-modal="true"
      aria-hidden="true"
      aria-labelledby="inspector-title"
      inert
    >
      <div class="inspector-bar">
        <button type="button" class="btn-sleek btn-quiet">
          Back to all projects
        </button>
      </div>
    </div>
  `);s(t,"button").addEventListener("click",e.onClose);let n=null,o=null;function i(r){var m;const d=w.find(u=>u.id===r),f=y(it(d));(m=t.querySelector(".inspector-shell"))==null||m.remove(),t.append(f),te(s(f,".stage-card"),r,!0),o=r}function a(r){const d=r!==null,f=d&&r!==n;n=r,t.classList.toggle("is-open",d),t.setAttribute("aria-hidden",String(!d)),t.inert=!d,f&&(r!==o&&i(r),t.scrollTop=0,requestAnimationFrame(()=>{s(t,"#inspector-title").focus({preventScroll:!0})}))}function l(r){const f=(w.findIndex(m=>m.id===n)+r+w.length)%w.length;e.onSelect(w[f].id)}return window.addEventListener("keydown",r=>{if(n){if(r.key==="Escape"){e.onClose();return}r.target instanceof HTMLInputElement||(r.key==="ArrowRight"&&l(1),r.key==="ArrowLeft"&&l(-1))}}),{element:t,update:a}}let O="work",g=null,P=null,ne=!1,R=!1,V;const L=document.documentElement,at=y('<a class="skip-link" href="#work">Skip to selected work</a>'),S=nt(W),q=ot({onClose:lt,onSelect:W}),ie=me({onSelectSection:rt,onSelectProject:W});function F(){ie.update({activeSection:O,openProjectId:g,isOnDarkSurface:g===null&&ne})}function B(){const e=g!==null;S.inert=e,S.setAttribute("aria-hidden",String(e)),L.style.overflow=e?"hidden":"",L.style.backgroundColor=e?"var(--bg-subtle)":"",q.update(g),F()}function oe(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}function G(e){return s(S,`#${e}`).getBoundingClientRect().top}function st(){const e=window.innerHeight,t=L.scrollHeight-2,n=window.scrollY+e>=t,o=e*.45;return n||G("contact")<o?"contact":G("about")<o?"about":"work"}function C(){ne=G("contact")<window.innerHeight-48,R||(O=st()),F()}function ae(){window.clearTimeout(V),R=!1,C()}function rt(e){O=e,R=!0,F(),window.clearTimeout(V),V=window.setTimeout(ae,1500),s(S,`#${e}`).scrollIntoView({behavior:oe()?"instant":"smooth",block:"start"})}function se(e){return s(S,`#project-${e}`)}function E(){for(const t of document.querySelectorAll(".project-stage, .stage-card"))t.style.removeProperty("view-transition-name");if(!P)return;(g?s(q.element,".stage-card"):se(P)).style.setProperty("view-transition-name","project-stage")}function re(e,t){if(!document.startViewTransition||oe()){t();return}L.classList.add("is-morphing"),P=e,E();const n=document.startViewTransition(()=>{t(),E()});n.ready.catch(()=>{}),n.finished.finally(()=>{L.classList.remove("is-morphing"),P=null,E()})}function W(e){const t=()=>{g=e,B()};g?t():re(e,t)}function lt(){if(!g)return;const e=se(g);e.scrollIntoView({behavior:"instant",block:"nearest"}),re(g,()=>{g=null,B(),e.focus({preventScroll:!0})})}s(document,"#app").append(at,S,q.element,ie.element);B();C();window.addEventListener("scroll",C,{passive:!0});window.addEventListener("resize",C);window.addEventListener("scrollend",ae);
