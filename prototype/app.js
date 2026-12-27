{
/* Fitdar app prototype: one phone, all screens. Plain JS, hash per screen. */
const P={
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
 map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',
 pulse:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',
 wallet:'<rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 10h18M16 15h2"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
 bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
 chart:'<path d="M3 21h18M6 17v-6M11 17V5M16 17v-9M20 17v-4"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c.8-3.5 3.5-5 7-5s6.2 1.5 7 5M16 4.5a3.5 3.5 0 0 1 0 7M18 15c2 .7 3.4 2.3 4 5"/>',
 qr:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
 store:'<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 4 2.6M10 20v-5h4v5"/>',
 coin:'<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .8-3 2s1.3 1.7 3 2 3 .8 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v2M12 16v2"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
 back:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 chev:'<path d="M15 6l-6 6 6 6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
 fire:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10.5 3 8 3.8C6 4.5 7 8 12 8zM12 8s1.5-5 4-4.2C18 4.5 17 8 12 8z"/>',
 watch:'<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4M12 9.5V12l1.5 1"/>',
 down:'<path d="M6 9l6 6 6-6"/>',
 out:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 8l-4 4 4 4M6 12h10"/>',
 heart:'<path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z"/>',
 share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 cam:'<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M9 7l1.5-3h3L15 7"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
 filter:'<path d="M4 6h16M7 12h10M10 18h4"/>',
 list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
 msg:'<path d="M4 5h16v11H9l-5 4z"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4c0 3 2 4 4 4M16 6h4c0 3-2 4-4 4M12 13v4M8 21h8"/>',
 moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
 flower:'<circle cx="12" cy="7" r="3"/><circle cx="17" cy="12" r="3"/><circle cx="12" cy="17" r="3"/><circle cx="7" cy="12" r="3"/><circle cx="12" cy="12" r="1"/>',
 wave:'<path d="M2 15c2 0 2-1.5 4-1.5S8 15 10 15s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M2 19.5c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/><circle cx="15" cy="7" r="2.5"/><path d="M5 12l4-4 3 2"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/>',
 star2:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.2 9.4l6.1-.8z"/>',
 doc:'<path d="M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h6"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 apple:'<path d="M12 7c1-2.5 3-3 4-3 0 1.5-.8 3-3 3.5M8 8c-2.5 0-4 2-4 5 0 4 2.5 8 4.5 8 1.3 0 2-.7 3.5-.7s2.2.7 3.5.7c2 0 4.5-4 4.5-8 0-3-1.5-5-4-5-1.5 0-2.5.8-4 .8S9.5 8 8 8z"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3.5 6 3.5 9s-.5 6-3.5 9c-3-3-3.5-6-3.5-9S9 6 12 3z"/>',
 alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.01"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18M7 15h4"/>',
 phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
 call:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'
};
const DIRECTIONAL=['back','chev','out','list']; /* mirrored in left-to-right languages */
const ic=(n,c='')=>`<svg class="i ${c} ${DIRECTIONAL.includes(n)?'dir':''}" viewBox="0 0 24 24" aria-hidden="true">${P[n]||''}</svg>`;
const starSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-2.9-5.4 2.9 1.1-6L3.2 9.4l6.1-.8z"/></svg>';
/* What a partner pays us is never shown as a percentage: it depends on the business and is agreed in writing (commission_for in the database).
 * The first 3 months are free, and nonprofits do not pay. */
const CREDIT=3; /* % of every purchase that comes back to the trainee (credit_purchase in the database) */
const KINDS={session:'אימון',pass:'כרטיסייה',membership:'מנוי',course:'קורס',online:'ליווי אונליין'};
const nis=n=>'₪'+n.toLocaleString('en-US');

/* The sport of a business decides its icon and colour, in the lists and on the map.
 * Icons: Material Design Icons (pictogrammers.com, Apache 2.0). The ids are stored in the database. */
const SPORTS={
 gym:{name:'חדר כושר',cls:'t-b',icon:'M20.57,14.86L22,13.43L20.57,12L17,15.57L8.43,7L12,3.43L10.57,2L9.14,3.43L7.71,2L5.57,4.14L4.14,2.71L2.71,4.14L4.14,5.57L2,7.71L3.43,9.14L2,10.57L3.43,12L7,8.43L15.57,17L12,20.57L13.43,22L14.86,20.57L16.29,22L18.43,19.86L19.86,21.29L21.29,19.86L19.86,18.43L22,16.29L20.57,14.86Z'},
 crossfit:{name:'קרוספיט',cls:'t-k',icon:'M16.2 10.7L16.8 8.3C16.9 8 17.3 6.6 16.5 5.4C15.9 4.5 14.7 4 13 4H11C9.3 4 8.1 4.5 7.5 5.4C6.7 6.6 7.1 7.9 7.2 8.3L7.8 10.7C6.7 11.8 6 13.3 6 15C6 17.1 7.1 18.9 8.7 20H15.3C16.9 18.9 18 17.1 18 15C18 13.3 17.3 11.8 16.2 10.7M9.6 9.5L9.1 7.8V7.7C9.1 7.7 8.9 7 9.2 6.6C9.4 6.2 10 6 11 6H13C13.9 6 14.6 6.2 14.9 6.5C15.2 6.9 15 7.6 15 7.6L14.5 9.5C13.7 9.2 12.9 9 12 9C11.1 9 10.3 9.2 9.6 9.5Z'},
 pilates:{name:'פילאטיס',cls:'t-p',icon:'M4 6C4 4.9 4.9 4 6 4S8 4.9 8 6 7.1 8 6 8 4 7.1 4 6M1 9H7L14 4L15.31 5.5L11.14 8.5H14L21.8 4L23 5.4L14.5 12L14 22H12L11.5 12L8 11H1V9Z'},
 yoga:{name:'יוגה',cls:'t-l',icon:'M12 4C13.11 4 14 4.89 14 6S13.11 8 12 8 10 7.11 10 6 10.9 4 12 4M21 16V14C18.76 14 16.84 13.04 15.4 11.32L14.06 9.72C13.68 9.26 13.12 9 12.53 9H11.5C10.89 9 10.33 9.26 9.95 9.72L8.61 11.32C7.16 13.04 5.24 14 3 14V16C5.77 16 8.19 14.83 10 12.75V15L6.12 16.55C5.45 16.82 5 17.5 5 18.21C5 19.2 5.8 20 6.79 20H9V19.5C9 18.12 10.12 17 11.5 17H14.5C14.78 17 15 17.22 15 17.5S14.78 18 14.5 18H11.5C10.67 18 10 18.67 10 19.5V20H17.21C18.2 20 19 19.2 19 18.21C19 17.5 18.55 16.82 17.88 16.55L14 15V12.75C15.81 14.83 18.23 16 21 16Z'},
 spinning:{name:'ספינינג ורכיבה',cls:'t-k',icon:'M5,20.5A3.5,3.5 0 0,1 1.5,17A3.5,3.5 0 0,1 5,13.5A3.5,3.5 0 0,1 8.5,17A3.5,3.5 0 0,1 5,20.5M5,12A5,5 0 0,0 0,17A5,5 0 0,0 5,22A5,5 0 0,0 10,17A5,5 0 0,0 5,12M14.8,10H19V8.2H15.8L13.86,4.93C13.57,4.43 13,4.1 12.4,4.1C11.93,4.1 11.5,4.29 11.2,4.6L7.5,8.29C7.19,8.6 7,9 7,9.5C7,10.13 7.33,10.66 7.85,10.97L11.2,13V18H13V11.5L10.75,9.85L13.07,7.5M19,20.5A3.5,3.5 0 0,1 15.5,17A3.5,3.5 0 0,1 19,13.5A3.5,3.5 0 0,1 22.5,17A3.5,3.5 0 0,1 19,20.5M19,12A5,5 0 0,0 14,17A5,5 0 0,0 19,22A5,5 0 0,0 24,17A5,5 0 0,0 19,12M16,4.8C17,4.8 17.8,4 17.8,3C17.8,2 17,1.2 16,1.2C15,1.2 14.2,2 14.2,3C14.2,4 15,4.8 16,4.8Z'},
 swim:{name:'שחייה',cls:'t-b',icon:'M2,18C4.22,17 6.44,16 8.67,16C10.89,16 13.11,18 15.33,18C17.56,18 19.78,16 22,16V19C19.78,19 17.56,21 15.33,21C13.11,21 10.89,19 8.67,19C6.44,19 4.22,20 2,21V18M8.67,13C7.89,13 7.12,13.12 6.35,13.32L11.27,9.88L10.23,8.64C10.09,8.47 10,8.24 10,8C10,7.66 10.17,7.35 10.44,7.17L16.16,3.17L17.31,4.8L12.47,8.19L17.7,14.42C16.91,14.75 16.12,15 15.33,15C13.11,15 10.89,13 8.67,13M18,7A2,2 0 0,1 20,9A2,2 0 0,1 18,11A2,2 0 0,1 16,9A2,2 0 0,1 18,7Z'},
 run:{name:'ריצה',cls:'t-l',icon:'M13.5,5.5C14.59,5.5 15.5,4.58 15.5,3.5C15.5,2.38 14.59,1.5 13.5,1.5C12.39,1.5 11.5,2.38 11.5,3.5C11.5,4.58 12.39,5.5 13.5,5.5M9.89,19.38L10.89,15L13,17V23H15V15.5L12.89,13.5L13.5,10.5C14.79,12 16.79,13 19,13V11C17.09,11 15.5,10 14.69,8.58L13.69,7C13.29,6.38 12.69,6 12,6C11.69,6 11.5,6.08 11.19,6.08L6,8.28V13H8V9.58L9.79,8.88L8.19,17L3.29,16L2.89,18L9.89,19.38Z'},
 tri:{name:'טריאתלון',cls:'t-b',icon:'M6.8 14.27A2.59 2.59 0 0 1 4.21 11.68A2.59 2.59 0 0 1 6.8 9.09A2.59 2.59 0 0 1 9.39 11.68A2.59 2.59 0 0 1 6.8 14.27M6.8 7.98A3.7 3.7 0 0 0 3.1 11.68A3.7 3.7 0 0 0 6.8 15.38A3.7 3.7 0 0 0 10.5 11.68A3.7 3.7 0 0 0 6.8 7.98M14.05 6.5H17.16V5.17H14.79L13.36 2.75C13.14 2.38 12.72 2.13 12.28 2.13C11.93 2.13 11.61 2.27 11.39 2.5L8.65 5.23C8.42 5.46 8.28 5.76 8.28 6.13C8.28 6.6 8.52 6.99 8.91 7.22L11.39 8.72V12.42H12.72V7.61L11.05 6.39L12.77 4.65M17.16 14.27A2.59 2.59 0 0 1 14.57 11.68A2.59 2.59 0 0 1 17.16 9.09A2.59 2.59 0 0 1 19.75 11.68A2.59 2.59 0 0 1 17.16 14.27M17.16 7.98A3.7 3.7 0 0 0 13.46 11.68A3.7 3.7 0 0 0 17.16 15.38A3.7 3.7 0 0 0 20.86 11.68A3.7 3.7 0 0 0 17.16 7.98M14.94 2.65C15.68 2.65 16.27 2.06 16.27 1.32C16.27 0.58 15.68 -0.01 14.94 -0.01C14.2 -0.01 13.61 0.58 13.61 1.32C13.61 2.06 14.2 2.65 14.94 2.65ZM1.5 18.6C3.8 17.6 6.2 16.9 8.5 16.9C10.8 16.9 13.2 18.7 15.5 18.7C17.8 18.7 20.2 16.9 22.5 16.9V19.7C20.2 19.7 17.8 21.5 15.5 21.5C13.2 21.5 10.8 19.7 8.5 19.7C6.2 19.7 3.8 20.4 1.5 21.4Z'},
 pt:{name:'אימון אישי',cls:'t-k',icon:'M8.5,9A6.5,6.5 0 0,0 2,15.5A6.5,6.5 0 0,0 8.5,22A6.5,6.5 0 0,0 15,15.5V13.91L22,12V9H11V11H9V9H8.5M11,2V7H9V2H11M6.35,7.28C5.68,7.44 5.04,7.68 4.43,8L2.14,4.88L3.76,3.7L6.35,7.28M17.86,4.88L16.32,7H13.85L16.24,3.7L17.86,4.88Z'},
 combat:{name:'אגרוף ואומנויות לחימה',cls:'t-k',icon:'M19,16V6H22V16H19M12,4C8,4 7,4 7,4C7,4 2,4 2,8V14C2,15.77 3,16.76 4.07,17.31C4.4,15.43 6.03,14 8,14H11V16H8A2,2 0 0,0 6,18C6,19.11 6.9,20 8,20H13C17,20 17,16 17,16V6C17,6 16,4 12,4Z'},
 dance:{name:'ריקוד',cls:'t-p',icon:'M14 3.5C14 4.33 13.33 5 12.5 5S11 4.33 11 3.5 11.67 2 12.5 2 14 2.67 14 3.5M8.5 5C7.67 5 7 5.67 7 6.5S7.67 8 8.5 8 10 7.33 10 6.5 9.33 5 8.5 5M14 12L13.22 9.75H16.18L18.34 8.67C18.71 8.5 18.86 8.04 18.67 7.67C18.5 7.3 18.04 7.14 17.67 7.33L16.85 7.74L16.36 6.9C16.07 6.25 15.36 5.88 14.66 6.04L12.19 6.57C11.5 6.72 11 7.35 11 8.07V8.77L8.57 10.39H8.58C8.5 10.46 8.39 10.55 8.33 10.67L7.44 12.44L5.66 13.33C5.29 13.5 5.14 13.97 5.33 14.34C5.46 14.6 5.73 14.75 6 14.75C6.11 14.75 6.23 14.73 6.34 14.67L8.56 13.56L9.6 11.5L11 13C10 16 3 20 3 20S7 22 12 22 21 20 21 20 16 16 14 12M16.85 11.09L16.53 11.25H15.33L15.39 11.41C15.91 12.44 16.67 13.5 17.5 14.44L16.97 11.03L16.85 11.09Z'},
 surf:{name:'גלישה',cls:'t-b',icon:'M22 23V21C20.59 21.05 19.22 20.9 18 20C16.24 21.25 13.77 21.25 12 20C10.23 21.25 7.76 21.25 6 20C4.78 20.9 3.41 21.05 2 21V23C3.37 23.05 4.78 22.94 6 22.25C7.84 23.25 10.15 23.25 12 22.25C13.85 23.25 16.16 23.25 18 22.25C19.22 22.94 20.63 23.05 22 23M20.5 11.97V9.95C18.74 9.96 17 9 16.18 7.41L15.29 5.86C15 5.4 14.55 5.11 14.07 4.97L8.5 3.94L5 6.38L6.13 8L8.95 6.1L10.97 6.43L8.81 7.88C8.21 8.29 7.88 9 8 9.71L8.53 12.81C7.12 12.26 3.21 11 3 13.23C3.36 15.67 6.07 17.32 8.06 18.82C9.5 19.29 11.06 18.58 12 17.46C13.32 19.16 15.89 19.46 17.5 18C17.03 17.58 16.5 17.15 16 16.8V12.95L12.19 9.95L14.44 8.44C15.62 10.59 18 12 20.5 11.97M14 14V15.47C14 15.43 11.66 14.16 11.81 14.24L10.73 13.7L10.31 11.08L14 14M19 3.5C19 4.61 18.11 5.5 17 5.5S15 4.61 15 3.5 15.9 1.5 17 1.5 19 2.4 19 3.5Z'},
 racket:{name:'טניס ופאדל',cls:'t-l',icon:'M18,15A4,4 0 0,1 22,19A4,4 0 0,1 18,23A4,4 0 0,1 14,19A4,4 0 0,1 18,15M18,17A2,2 0 0,0 16,19A2,2 0 0,0 18,21A2,2 0 0,0 20,19A2,2 0 0,0 18,17M6.05,14.54C6.05,14.54 7.46,13.12 7.47,10.3C7.11,8.11 7.97,5.54 9.94,3.58C12.87,0.65 17.14,0.17 19.5,2.5C21.83,4.86 21.35,9.13 18.42,12.06C16.46,14.03 13.89,14.89 11.7,14.53C8.88,14.54 7.46,15.95 7.46,15.95L3.22,20.19L1.81,18.78L6.05,14.54M18.07,3.93C16.5,2.37 13.5,2.84 11.35,5C9.21,7.14 8.73,10.15 10.29,11.71C11.86,13.27 14.86,12.79 17,10.65C19.16,8.5 19.63,5.5 18.07,3.93Z'},
 other:{name:'ספורט אחר',cls:'t-p',icon:'M20,2H4V4L9.81,8.36C6.14,9.57 4.14,13.53 5.35,17.2C6.56,20.87 10.5,22.87 14.19,21.66C17.86,20.45 19.86,16.5 18.65,12.82C17.95,10.71 16.3,9.05 14.19,8.36L20,4V2M14.94,19.5L12,17.78L9.06,19.5L9.84,16.17L7.25,13.93L10.66,13.64L12,10.5L13.34,13.64L16.75,13.93L14.16,16.17L14.94,19.5Z'}
};
const PIN={'t-b':['#2B5CFF','#FFFFFF'],'t-l':['#C8F542','#14161B'],'t-k':['#14161B','#C8F542'],'t-p':['#EEF2FF','#2B5CFF']};
const GOALS={move:'להתחיל לזוז',strong:'להתחזק',lose:'לרדת במשקל',compete:'להתכונן לתחרות',calm:'גמישות ונשימה'};
const sportIc=id=>`<svg class="i f" viewBox="0 0 24 24" aria-hidden="true"><path d="${(SPORTS[id]||SPORTS.other).icon}"/></svg>`;

/* shown to someone looking around without an account; signed in, S.places holds the real businesses */
const PLACES=[
 {id:'galim',type:'studio',sport:'pilates',lat:32.8015,lng:34.9885,name:'סטודיו גלים',cat:'פילאטיס מכשירים',area:'חיפה, כרמל',km:0.8,rate:4.9,n:38,price:80,cls:'t-b',ver:1,tab:'gym',langs:['he','en']},
 {id:'box',type:'studio',sport:'crossfit',lat:32.8095,lng:34.999,name:'בוקס האוס',cat:'קרוספיט',area:'חיפה, הדר',km:1.4,rate:4.8,n:52,price:65,cls:'t-l',ver:1,tab:'gym',langs:['he','ar','en']},
 {id:'dana',type:'pt',sport:'pt',lat:32.793,lng:34.986,name:'דנה כהן',cat:'מאמנת אישית',area:'בחוץ או בפארק',km:2.1,rate:5.0,n:21,price:180,ini:'דכ',cls:'t-k',ver:1,tab:'pt',langs:['he','ru']},
 {id:'yoga',type:'group',sport:'yoga',lat:32.785,lng:35.01,name:'יוגה בגינה',cat:'יוגה',area:'חיפה, נווה שאנן',km:2.6,rate:4.6,n:12,price:55,cls:'t-l',ver:0,tab:'gym',langs:['ar','he']},
 {id:'yam',type:'group',sport:'swim',lat:32.833,lng:34.979,name:'שחייה בים השקט',cat:'שחייה',area:'בת גלים',km:3.0,rate:4.7,n:17,price:70,cls:'t-p',ver:0,tab:'gym',langs:['ru']},
 {id:'omar',type:'pt',sport:'gym',lat:32.7996,lng:35.001,name:'עומר חטיב',cat:'מאמן כוח',area:'נצרת + אונליין',km:5.2,rate:4.9,n:30,price:150,ini:'עח',cls:'t-b',ver:1,tab:'online',langs:['ar']},
 {id:'swim',type:'center',sport:'swim',lat:32.7960,lng:34.9930,kind:'course',name:'בית הספר לשחייה גל',cat:'קורס שחייה למבוגרים',area:'חיפה, כרמל',km:1.9,rate:4.8,n:16,price:960,trial:60,meets:12,months:3,cls:'t-b',ver:1,tab:'course',langs:['he','ar','en'],
  about:'לומדים לשחות נכון, מהנשימה ועד ארבעת הסגנונות. קבוצה קבועה עם אותו מאמן לאורך כל הקורס.',
  facts:[['users','קבוצה קבועה','עד 8 משתתפים'],['cal','12 מפגשים','3 חודשים, פעם בשבוע'],['shield','מאמן מוסמך','מציל ומדריך שחייה']],
  groups:[['ראשון 19:00','3 מקומות','4 בינואר'],['רביעי 20:00','5 מקומות','7 בינואר'],['שישי 09:00','2 מקומות','9 בינואר']]},
 {id:'tri',type:'pt',sport:'tri',kind:'online',name:'מאיה רז',cat:'ליווי ריצה וטריאתלון',area:'אונליין',rate:4.9,n:27,price:390,ini:'מר',cls:'t-k',ver:1,tab:'online',langs:['he','en','ru'],
  about:'תוכנית אישית לריצה או לטריאתלון, שמתעדכנת כל שבוע לפי האימונים שלכם. מתאימה גם למי שגר רחוק.',
  facts:[['pulse','תוכנית שבועית','דרך TrainingPeaks'],['msg','ליווי בצ׳אט','תשובה תוך יום'],['trophy','לקראת מטרה','מ-5 ק״מ ועד איש הברזל']]}
];
/* real businesses (src/places.ts): one row each, whatever it sells. Nobody is ever listed twice (Annette) */
const DOOR=['session','pass','membership'];
/* what a row says about price: the cheapest of these, what it is for, and "from" when there is more than one price */
function priced(L){
 if(!L.length)return {price:0};const l=L.reduce((a,b)=>b.price_agorot<a.price_agorot?b:a);
 return {price:l.price_agorot/100,per:priceFor(l),from:L.some(x=>x.price_agorot>l.price_agorot)};
}
const sportOf=k=>SPORTS[k]||SPORTS.other;
const sportsText=b=>b.cats.map(k=>sportOf(k).name).join(' · ');
const isOnline=b=>PF.isOnline(b.facts);
const areaOf=b=>isOnline(b)?tr('אונליין'):[b.address&&esc(b.address),townName(b.city)].filter(Boolean).join(', ');
const baseRow=b=>({biz:b,sport:b.cat,cls:sportOf(b.cat).cls,name:esc(b.name),...(isOnline(b)?{lat:null,lng:null}:{lat:b.lat,lng:b.lng}),langs:b.langs,live:true,rate:b.rating,n:b.reviews_count});
/* `kind` is set only when people can't just come in: courses, or nothing but online programs. The price is of what comes first. */
const sold=(b,k)=>b.listings.filter(l=>l.kind==k);
function placeRowOf(b){
 const kind=[...DOOR,'course','online'].find(k=>sold(b,k).length),at=kind?sold(b,kind):[],long=kind&&!DOOR.includes(kind);
 return {...baseRow(b),id:b.id,cat:sportsText(b),area:kind=='online'?'אונליין':areaOf(b),img:(b.photos||[])[0]||at.map(l=>l.photo).find(Boolean),...priced(at),tab:b.kind=='pt'?'pt':'gym',online:sold(b,'online').length>0,...(long?{kind}:{})};
}
/* under "courses" and "online" the same row shows what it has of that */
const hasTab=(p,k)=>k=='all'||p.tab==k||!!p.live&&['course','online'].includes(k)&&sold(p.biz,k).length>0;
function asTab(p,k){
 if(!p.live||!['course','online'].includes(k))return p;const L=sold(p.biz,k);
 return {...p,kind:k,...priced(L),cat:L.length==1?esc(L[0].name):p.cat};
}
const allPlaces=()=>S.user?(S.places||[]).filter(b=>b.published).map(placeRowOf):PLACES;
/* A business is shown only to people who speak at least one of the languages it serves in: in the lists, the search, the map, "available now", saved places and its own page. */
const suits=p=>p.langs.some(l=>S.langs.includes(l));
const places=()=>allPlaces().filter(suits);
const placeOf=id=>{const L=S.user&&S.user.staff?allPlaces():places();return L.find(p=>p.id==id)||L.find(p=>p.live&&p.biz.id==id)}; /* our staff checks pages in every language */
/* their own sports first, then whatever is closest */
const mySport=p=>(p.live?p.biz.cats:[p.sport]).some(k=>S.sports.includes(k));
const likeMe=(a,b)=>isPaused(a)-isPaused(b)||mySport(b)-mySport(a)||nearest(a,b);
/* The business closed its registration for now (pauseCard): it is still shown, but nobody can book. Our server refuses it too. */
const isPaused=p=>!!(p.live?p.biz.paused:p.id=='galim'&&SAMPLE_BIZ.paused);
const pausedPill=`<span class="pill off">${ic('lock')}לא מקבלים לקוחות כרגע</span>`;
const pausedNote=()=>`<div class="card row" style="margin-top:14px"><span class="tile t-k" style="width:48px;height:48px;border-radius:14px">${ic('lock')}</span><span class="col grow"><span class="b" style="font-size:17px">לא מקבלים לקוחות כרגע</span><span class="small">אי אפשר להזמין כאן עכשיו. לחצו על הלב כדי לשמור את המקום ולבדוק שוב בהמשך.</span></span></div>`;
/* distance in a straight line, from where the person is or else from the middle of their city */
const here=()=>S.loc.here||S.center[S.city];
function dist(p){
 if(p.km!==undefined)return p.km;const h=here();if(!h||p.lat==null)return null;
 const rad=Math.PI/180,x=Math.sin((p.lat-h.lat)*rad/2)**2+Math.cos(h.lat*rad)*Math.cos(p.lat*rad)*Math.sin((p.lng-h.lng)*rad/2)**2;
 return 12742*Math.asin(Math.sqrt(x));
}
const inReach=p=>p.kind=='online'||p.online||dist(p)==null||dist(p)<=S.km;
const nearest=(a,b)=>(dist(a)??1e4)-(dist(b)??1e4);
/* how far */
const kmText=p=>{const d=dist(p);return d==null?'':`${d<10?d.toFixed(1):Math.round(d)} ק״מ`};
const where=p=>p.kind=='online'?'מכל מקום':p.online&&dist(p)>S.km?'אונליין':kmText(p);
/* A price never stands alone: it always says what it is for (Annette). */
const PRICE_FOR={session:'לאימון',pass:'לכל הכרטיסייה',membership:'לחודש',course:'לקורס',online:'לחודש'};
const priceFor=l=>l.kind=='pass'&&l.sessions?`ל-${l.sessions} כניסות`:PRICE_FOR[l.kind];
const per=p=>p.per||PRICE_FOR[p.kind||'session'];
/* open_hours: seven days from Sunday, ["06:00","22:00"] or null; closing before opening means after midnight */
const mins=t=>+t.slice(0,2)*60+ +t.slice(3,5);
const clock=n=>`${String(Math.floor(n/60)%24).padStart(2,'0')}:${String(n%60).padStart(2,'0')}`;
const nowMins=()=>new Date().getHours()*60+new Date().getMinutes();
/* when it closes, in minutes from the start of today, or null when it is closed now */
function openUntil(b){
 if(!b.open_hours)return null;const d=new Date().getDay(),n=nowMins(),today=b.open_hours[d],before=b.open_hours[(d+6)%7];
 if(before&&mins(before[1])<=mins(before[0])&&n<mins(before[1]))return mins(before[1]);
 if(!today||n<mins(today[0]))return null;const end=mins(today[1])<=mins(today[0])?mins(today[1])+1440:mins(today[1]);
 return n<end?end:null;
}
/* classes of today that start between now and `until`, soonest first */
const classesUntil=until=>places().filter(p=>p.live&&!p.kind&&!isPaused(p)&&inReach(p)).flatMap(p=>p.biz.listings.filter(l=>!oneOnOne(p,l)).flatMap(l=>l.times.filter(t=>t.day==new Date().getDay()&&mins(t.at)>=nowMins()&&mins(t.at)<=until).map(t=>({p,l,at:t.at})))).sort((a,b)=>mins(a.at)-mins(b.at));
const openNow=()=>places().filter(p=>p.live&&!p.kind&&!isPaused(p)&&inReach(p)&&openUntil(p.biz)!=null).sort(nearest);
const DEV=[
 {id:'apple',name:'Apple Watch',sub:'אימונים, דופק ושינה',bg:'#14161B',lbl:'',icon:'apple',gets:'אימונים, דופק, שינה'},
 {id:'garmin',name:'Garmin',sub:'Garmin Connect',bg:'#1868B7',lbl:'GARMIN',gets:'אימונים, מסלולים, דופק, שינה'},
 {id:'strava',name:'Strava',sub:'ריצה, רכיבה ושחייה',bg:'#FC4C02',lbl:'STRAVA',gets:'אימונים, מרחקים וקצב'},
 {id:'whoop',name:'WHOOP',sub:'התאוששות ועומס',bg:'#3A3D45',lbl:'WHOOP',gets:'התאוששות, שינה, עומס יומי'}
];
const SCREENS=[
 ['welcome','מסך פתיחה','בחירה: מתאמן או שותף'],
 ['t-auth','כניסה','מתאמנים'],['join','הרשמה, צעד אחר צעד','מתאמנים'],['t-details','הפרטים שלי','מתאמנים'],['t-devices','חיבור שעון ואפליקציות','מתאמנים'],
 ['t-home','בית','מתאמנים'],['t-search','חיפוש: רשימה','מתאמנים'],['t-map','חיפוש: מפה','מתאמנים'],['t-now','פנוי עכשיו','מתאמנים'],['t-place','עמוד מקום','מתאמנים'],['t-service','עמוד שירות','מתאמנים'],
 ['t-book','הזמנת אימון','מתאמנים'],['t-ask','בקשת הזמנה','מתאמנים'],['t-ticket','ההזמנה שלי','מתאמנים'],['t-join','הרשמה לקורס או לליווי','מתאמנים'],['t-joined','נרשמתם','מתאמנים'],['t-activity','הפעילות שלי','מתאמנים'],['t-badges','לוח התגים','מתאמנים'],['t-wallet','ארנק והטבות','מתאמנים'],['t-pay','תשלומים וחשבוניות','מתאמנים'],['t-profile','פרופיל','מתאמנים'],['t-saved','מקומות שמורים','מתאמנים'],['t-bookings','ההזמנות שלי','מתאמנים'],
 ['p-auth','כניסה','שותפים'],['p-home','לוח בקרה','שותפים'],['p-customers','לקוחות','שותפים'],['p-scan','אישור הגעה','שותפים'],['p-listing','העסק שלי','שותפים'],['p-info','פרטי העסק','שותפים'],['p-langs','שפות השירות','שותפים'],['p-team','הצוות','שותפים'],['p-special','מה מיוחד אצלכם','שותפים'],['p-cover','ביטוח וכללים','שותפים'],['p-sign','אישורים וחתימה','שותפים'],['p-where','כתובת ומיקום','שותפים'],['p-hours','שעות פעילות','שותפים'],['p-bio','על העסק','שותפים'],['p-photos','תמונות','שותפים'],['p-services','אימונים ומחירים','שותפים'],['p-certs','תעודות','שותפים'],['p-papers','מסמכי העסק','שותפים'],['p-preview','תצוגה מקדימה','שותפים'],['p-service','תצוגה מקדימה: שירות','שותפים'],['p-profile','פרופיל','שותפים'],['p-money','עמלות ותשלומים','שותפים'],['s-list','ניהול עסקים','שותפים'],['s-edit','בדיקת עסק','שותפים']
];
/* Languages. One list for everything: the app itself, what trainees speak, what businesses serve in. */
const LANGS=[['he','עברית'],['ar','العربية'],['ru','Русский'],['en','English']];
const langBtn=()=>`<button class="langbtn" data-act="uis" aria-label="שפת האפליקציה">${ic('globe')}<b>${S.ui.toUpperCase()}</b></button>`;
const langNames=l=>LANGS.filter(([k])=>l.includes(k)).map(([,n])=>n).join(' · ');
const rtl=()=>S.ui=='he'||S.ui=='ar';
/* a place is suggested when it serves in at least one language the trainee speaks */
/* the pages of the sign-up, see STEP */
const JOIN={t:['name','email','phone','photo','sports','goals','where','friend','langs','watch'],p:['name','email','phone','bkind','niche','biz','bteam','bwhere','bhours','blangs']};
const S={ui:'he',langs:['he'],langsSet:false,blangs:['he','en'],query:'',noshow:false,scr:'welcome',sheet:'',toast:'',side:'',steps:JOIN.t,step:0,bizNew:false,share:false,typed:{},credits:null,payOpen:false,payBy:'card',sales:null,reviews:null,mper:'30',mrange:null,mmax:30,how:false,stars:0,stimes:[],tday:0,tat:'18:00',role:'',saved:[],badges:[],way:'code',code:null,sports:['pilates','run'],goals:['strong'],bio:'',places:undefined,loc:{mode:'off',here:null,denied:false},center:{},until:'',w:{status:{},direct:{},workouts:[],recovery:{},failed:[]},news:{on:false,denied:false,asked:true,news:[],seen:null},nlang:'he',wbusy:'',tab:'all',day:0,slot:2,period:'m',cust:'all',got:'',visit:null,biz:{kind:'studio',cats:['pilates'],hours:null},pass:8,place:'galim',km:5,city:'חיפה',user:null,busy:'',f:{},err:{},ok:{},pay:null,group:0,book:{},bk:'',ask:{day:0,at:'18:00',slot:0,gift:true},wd:{}};
const SAMPLE_TRAINEE={sports:S.sports,goals:S.goals,city:S.city,km:S.km};
const hist=[];
/* the signed-in person (AppUser in src/account.ts); without an account they are a guest */
const esc=t=>String(t).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const myName=()=>S.user?esc(`${S.user.first} ${S.user.last}`.trim()||S.user.email.split('@')[0]):'אורח/ת';
const myFace=(px=44)=>S.user&&S.user.photo?`<img class="av" src="${esc(S.user.photo)}" alt="" style="width:${px}px;height:${px}px">`:`<span class="av" style="width:${px}px;height:${px}px;font-size:${Math.round(px*.38)}px">${[...tr(myName())][0]}</span>`;
const bizName=()=>S.user&&S.user.business?esc(S.user.business.name):'סטודיו גלים';
/* what a trainee must fill in before starting */
/* an address, or the location of the phone instead */
const complete=u=>!!(u.first&&u.last&&u.phone&&u.email&&u.photo&&(u.city&&u.address||u.shareLocation));
const traineeStart=()=>S.user&&!(complete(S.user)&&S.user.onboarded)?'join':'t-home';

/* shared pieces */
const back=(to,title,end='')=>`<div class="top"><button class="ib" data-act="back:${to}" aria-label="חזרה">${ic('back')}</button><div class="b" style="font-size:17px">${title}</div>${end||'<span style="width:44px"></span>'}</div>`;
const railLogo='<img class="rail" src="fitdar-wordmark-black.svg" alt="Fitdar">';
const tTabs=on=>`<nav class="tabs" aria-label="ניווט">${railLogo}${[['t-home','home','בית'],['t-search','search','חיפוש'],['t-activity','pulse','פעילות'],['t-wallet','wallet','ארנק'],['t-profile','user','פרופיל']].map(([s,i,l])=>`<button data-go="${s}" class="${on==s?'on':''}">${ic(i)}${l}</button>`).join('')}</nav>`;
const pTabs=on=>`<nav class="tabs" aria-label="ניווט">${railLogo}${[['p-home','chart','לוח בקרה'],['p-customers','users','לקוחות'],['p-scan','qr','הגעה',1],['p-money','coin','כספים'],['p-profile','user','פרופיל']].map(([s,i,l,f])=>f?`<button data-go="${s}" aria-label="${l}"><span class="fab">${ic(i)}</span>${l}</button>`:`<button data-go="${s}" class="${on==s?'on':''}">${ic(i)}${l}</button>`).join('')}</nav>`;
const sw=(on,act)=>`<button class="switch ${on?'on':''}" data-act="${act}" role="switch" aria-checked="${!!on}" aria-label="הפעלה"></button>`;
const thumb=(p,sz=64)=>p.img?`<img class="tile" src="${esc(p.img)}" alt="" style="width:${sz}px;height:${sz}px">`:p.ini?`<span class="tile ${p.cls}" style="width:${sz}px;height:${sz}px;border-radius:50%;font-weight:900;font-size:${sz/2.8}px">${p.ini}</span>`:`<span class="tile ${p.cls}" style="width:${sz}px;height:${sz}px">${sportIc(p.sport)}</span>`;
const rating=p=>!p.rate?'<span class="pill g">חדש</span>':`<span class="star">${starSvg}${p.rate.toFixed(1)}</span>`;
const ver=`<span class="verified">${ic('shield')}שותף מאומת</span>`;
const langLine=p=>`<span class="small langs">${ic('globe')}<bdi>${langNames(p.langs)}</bdi></span>`;
const langChips=(act,on)=>`<div class="chips wrap" role="group">${LANGS.map(([k,n])=>`<button class="chip ${on.includes(k)?'on':''}" data-act="${act}:${k}" aria-pressed="${on.includes(k)}" lang="${k}">${on.includes(k)?ic('check'):''}${n}</button>`).join('')}</div>`;
/* form fields: what is typed lives in S.f, so it survives a redraw; render() fills it back in */
const field=(k,label,attrs='',ltr)=>`<div class="field"><label for="f-${k}">${label}</label><input id="f-${k}" data-f="${k}" ${attrs} ${ltr?`dir="ltr" style="text-align:${rtl()?'right':'left'}"`:''} ${S.err[k]?`aria-invalid="true" aria-describedby="e-${k}"`:''}>${S.err[k]?`<span class="ferr" id="e-${k}">${S.err[k]}</span>`:''}</div>`;
/* Towns come from the list in towns.js only. The Hebrew name is what we save; people search and see it in their own language. */
const plain=t=>t.toLowerCase().replace(/[^\p{L}\d]/gu,'');
const TOWN_KEYS=TOWNS.map(t=>[t.he,t.en,t.ar,t.ru].filter(Boolean).map(plain));
const townOf=name=>{const q=plain(name||'');if(!q)return;const i=TOWN_KEYS.findIndex(k=>k.includes(q));return TOWNS[i<0&&q.length>2?TOWN_KEYS.findIndex(k=>k.some(x=>x.startsWith(q))):i]};
const townName=he=>{const t=TOWNS.find(x=>x.he==he);return esc(t?t[S.ui]||t.en:he||'')};
const townMatches=text=>{const q=plain(text),at=n=>TOWNS.filter((_,i)=>TOWN_KEYS[i].some(k=>n?k.includes(q)&&!k.startsWith(q):k.startsWith(q)));return [...at(0),...new Set(at(1))].filter((t,i,l)=>l.indexOf(t)==i).slice(0,6)};
const townValue=k=>k=='ct'?S.city:S.f[k]||'';
const setTown=(k,he)=>{if(k=='ct')S.city=he;else S.f[k]=he};
const townField=(k,label)=>`<div class="field town"><label for="f-${k}">${label}</label><input id="f-${k}" data-town="${k}" role="combobox" aria-expanded="false" aria-controls="l-${k}" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="60" placeholder="מתחילים להקליד ובוחרים מהרשימה" ${S.err[k]?`aria-invalid="true" aria-describedby="e-${k}"`:''}><div class="towns" id="l-${k}" role="listbox"></div>${S.err[k]?`<span class="ferr" id="e-${k}">${S.err[k]}</span>`:''}</div>`;
function showTowns(input){
 const k=input.dataset.town,box=document.getElementById('l-'+k),L=townMatches(input.value);
 box.innerHTML=L.map(t=>`<button type="button" role="option" data-act="town:${k}:${TOWNS.indexOf(t)}">${ic('pin')}<bdi>${esc(t[S.ui]||t.en)}</bdi></button>`).join('')||'<p class="small">לא מצאנו עיר כזו. נסו כתיב אחר או את העיר הקרובה.</p>';
 translate(box);input.setAttribute('aria-expanded','true');
 if(box.getBoundingClientRect().bottom>(window.visualViewport?.height||innerHeight)-8)input.closest('.field').scrollIntoView({block:'start'}); /* keep the list above the keyboard */
}
function pickTown(k,i){
 const input=document.getElementById('f-'+k);setTown(k,TOWNS[i].he);delete S.typed[k];delete S.err[k];
 input.value=TOWNS[i][S.ui]||TOWNS[i].en;input.removeAttribute('aria-invalid');input.setAttribute('aria-expanded','false');input.blur();
 document.getElementById('l-'+k).innerHTML='';document.getElementById('e-'+k)?.remove();
}
const badTown=k=>townValue(k)?'':S.typed[k]?'בחרו עיר מתוך הרשימה':'שדה חובה';
const agree=(k,html)=>`<label class="row small" style="gap:10px;margin:4px 0 16px;color:var(--ink)"><input type="checkbox" data-ok="${k}" style="width:22px;height:22px;flex:none;accent-color:#2B5CFF"><span>${html}${S.err[k]?`<span class="ferr" style="display:block">${S.err[k]}</span>`:''}</span></label>`;
const legal=(k,l)=>`<button class="b" style="color:var(--blue);text-decoration:underline" data-act="legal:${k}">${l}</button>`;
/* ticked on the first page of the sign-up, before an account is opened in any way */
const tick=()=>S.role=='p'?'partner':'terms';
const agreeTerms=()=>agree(tick(),`<span>קראתי ואני מאשר/ת:</span> ${S.role=='p'?legal('partner-terms','תנאי השותפים'):legal('terms','תנאי השימוש')} · ${legal('privacy','מדיניות הפרטיות')}`);
const mustAgree=()=>S.scr=='join'&&!S.ok[tick()]?{[tick()]:'צריך לאשר כדי להמשיך'}:{};
/* the partners' dashboard on the website (web/): the same partner screens in a browser, without the trainee side */
const WEB=!!window.FITDAR_WEB;
const social=()=>`<div class="col" style="gap:8px;margin-bottom:16px">${[['apple',ic('apple'),'Apple'],['google','<b style="color:var(--blue);font-size:19px">G</b>','Google']].slice(WEB?1:0).map(([k,i,l])=>`<button class="btn ghost" data-act="login:${k}" ${S.busy?'disabled':''}>${S.busy==k?'מתחברים…':`${i}המשך עם ${l}`}</button>`).join('')}</div>`;
const mailField=()=>field('email','מייל','type="email" inputmode="email" autocomplete="username" autocapitalize="off" autocorrect="off"',1);
const mailFields=()=>mailField()+field('pass','סיסמה','type="password" autocomplete="current-password"',1);
const forgot='<p class="small" style="margin:0 0 16px"><button class="b" style="color:var(--blue);min-height:44px" data-act="forgot">שכחתי סיסמה</button></p>';
/* What the business is, then its sports: "Studio · Pilates". A trainer with one sport is named by it: "Pilates coach". */
function whatIs(p){
 const kind=p.live?p.biz.kind:p.type,label=say((PF.KINDS.find(k=>k.id==kind)||{}).t),cats=(p.live?p.biz.cats:[p.sport]).filter(k=>k!='pt'&&k!='other');
 if(kind=='pt'&&cats.length==1)return [cats[0]=='gym'?'מאמן/ת כושר':`מאמן/ת ${sportOf(cats[0]).name}`];
 const words=[label,...cats.map(k=>sportOf(k).name)].filter(Boolean);
 return words.length?[...new Set(words)]:[p.cat];
}
/* a result card, like a ticket: the photo fills one end from top to bottom */
const placeRow=p=>`<button class="card tk" data-place="${p.id}"><span class="pic ${p.cls}">${p.img?`<img src="${esc(p.img)}" alt="">`:p.ini?`<b>${p.ini}</b>`:sportIc(p.sport)}${p.rate?'':'<span class="pill w">חדש</span>'}</span><span class="col grow in"><span class="b nm">${p.name}</span><span class="what">${spans(whatIs(p))}</span>${p.kind&&(!p.live||p.cat!=sportsText(p.biz))?`<span class="small">${p.cat}</span>`:''}<span class="row meta">${where(p)?`<span class="pill">${where(p)}</span>`:''}${p.rate?rating(p):''}${p.n?`<span class="small">(${p.n})</span>`:''}${p.ver?`<span class="verified" aria-label="שותף מאומת">${ic('shield')}</span>`:''}${p.kind=='online'?'':`<span class="small">${p.area}</span>`}</span>${isPaused(p)?pausedPill:''}${langLine(p)}</span><span class="col cost">${p.price?`${p.from?'<span class="small">החל מ־</span>':''}<span class="b">${nis(p.price)}</span><span class="small">${per(p)}</span>`:''}</span></button>`;
/* watch and apps: S.w is what the iPhone app really read (src/wearables.ts) */
const isOn=id=>S.w.status[id]=='on';
/* Apple Watch works only with an iPhone, so Android does not list it */
const devs=()=>DEV.filter(d=>d.id!='apple'||S.w.hasApple!==false);
const onCount=()=>DEV.filter(d=>isOn(d.id)).length;
const devLogo=d=>`<span class="lg" style="background:${d.bg}">${d.icon?ic(d.icon):d.lbl}</span>`;
const hhmm=t=>new Date(t).toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'});
const devList=()=>devs().map(d=>{const st=S.w.status[d.id];
 const sub=st=='on'?(S.w.failed.includes(d.id)?'מחובר · לא הצלחנו לעדכן כרגע':`מחובר · עודכן ב-${hhmm(S.w.syncedAt)}`):st=='waiting'?'ממתין לנתונים ראשונים':d.sub;
 const end=S.wbusy==d.id?'<span class="small b">מתחבר…</span>':st=='on'?`<button class="pill bl" style="min-height:44px" data-act="dev:${d.id}">${ic('check')}מחובר</button>`:`<button class="btn sm${st=='waiting'||soon(d.id)?' ghost" style="background:var(--paper)':''}" data-act="dev:${d.id}">${st=='waiting'?'פרטים':soon(d.id)?'בקרוב':'חיבור'}</button>`;
 return `<div class="card dev">${devLogo(d)}<span class="col grow"><span class="b">${d.name}</span><span class="small">${sub}</span></span>${end}</div>`}).join('');
const SPORT=[[/walk|hik/i,'הליכה'],[/run/i,'ריצה'],[/cycl|ride|bik|spin/i,'רכיבה'],[/swim/i,'שחייה'],[/pilates|barre/i,'פילאטיס'],[/yoga/i,'יוגה'],[/box/i,'אגרוף'],[/martial|wrestl/i,'אומנויות לחימה'],[/interval|hiit|cross_?-?fit|functional/i,'אימון פונקציונלי'],[/strength|weight|power/i,'אימון כוח'],[/danc/i,'ריקוד'],[/surf/i,'גלישה'],[/pickleball/i,'פיקלבול'],[/tennis|padel/i,'טניס'],[/row/i,'חתירה'],[/soccer/i,'כדורגל'],[/basketball/i,'כדורסל'],[/elliptical/i,'אליפטיקל'],[/stair/i,'מדרגות']];
const sportName=t=>(SPORT.find(([r])=>r.test(t))||[0,'אימון'])[1];
const SRC={apple:['#14161B','AW'],garmin:['#1868B7','GRMN'],strava:['#FC4C02','STRV'],whoop:['#3A3D45','WHP'],other:['#5B5F6B','APP']};
const LOCALE={he:'he-IL',ar:'ar-u-nu-latn',ru:'ru-RU',en:'en-GB'};
const dayStart=t=>new Date(t).setHours(0,0,0,0);
const dayName=t=>{const n=Math.round((dayStart(Date.now())-dayStart(t))/864e5);return n==0?'היום':n==1?'אתמול':n<7?new Date(t).toLocaleDateString(LOCALE[S.ui],{weekday:'long'}):new Date(t).toLocaleDateString(LOCALE[S.ui],{day:'numeric',month:'long'})};
const xp=w=>Math.floor(w.minutes/10)*10;
const watchRow=w=>{const[c,l]=SRC[w.source];return `<span class="src" style="background:${c}">${l}</span><span class="col grow"><span class="b">${sportName(w.type)}${w.km>=.1?` · ${w.km.toFixed(1)} ק״מ`:''}</span><span class="small">${dayName(w.start)} ${hhmm(w.start)} · ${w.minutes} דק׳${w.heartRate?` · דופק ממוצע ${w.heartRate}`:''}</span></span>${xp(w)?`<span class="pill">+${xp(w)} XP</span>`:''}`};
/* A real QR code of a short text in capitals and digits, up to 20 characters: version 1, level M, mask 0 */
const QR_CHARS='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:';
function qr(text){
 const n=21,v=[...text].map(c=>QR_CHARS.indexOf(c)),bin=(x,l)=>x.toString(2).padStart(l,'0');
 let bits='0010'+bin(v.length,9);for(let i=0;i<v.length;i+=2)bits+=i+1<v.length?bin(v[i]*45+v[i+1],11):bin(v[i],6);
 bits+='0000';bits=bits.padEnd(Math.ceil(bits.length/8)*8,'0');for(let i=0;bits.length<128;i++)bits+=i%2?'00010001':'11101100';
 const data=bits.match(/.{8}/g).map(b=>parseInt(b,2)),mul=(a,b)=>{let r=0;for(;b;b>>=1){if(b&1)r^=a;a=a<<1^(a>>7)*285}return r};
 let gen=[1];for(let i=0,r=1;i<10;i++,r=mul(r,2))gen=[...gen,0].map((c,k)=>c^(k?mul(gen[k-1],r):0));
 const rest=[...data,...Array(10).fill(0)];for(let i=0;i<16;i++){const f=rest[i];gen.forEach((g,k)=>rest[i+k]^=mul(g,f))}
 const all=[...data,...rest.slice(16)].map(b=>bin(b,8)).join(''),m=Array.from({length:n},()=>Array(n).fill(null));
 for(const [X,Y] of [[0,0],[n-7,0],[0,n-7]])for(let y=-1;y<8;y++)for(let x=-1;x<8;x++)if(m[Y+y]&&X+x>=0&&X+x<n){const d=Math.max(Math.abs(x-3),Math.abs(y-3));m[Y+y][X+x]=+(d<2||d==3)}
 for(let i=8;i<n-8;i++)m[6][i]=m[i][6]=+(i%2==0);
 [...'101010000010010'].forEach((b,i)=>{b=+b;if(i<8)m[8][i<6?i:i+1]=b;else m[i<9?7:14-i][8]=b;if(i<7)m[n-1-i][8]=b;else m[8][n-15+i]=b});m[n-8][8]=1;
 let k=0,up=true;for(let x=n-1;x>0;x-=2){if(x==6)x--;for(let a=0;a<n;a++){const y=up?n-1-a:a;for(const c of [x,x-1])if(m[y][c]===null)m[y][c]=+all[k++]^((y+c)%2==0)}up=!up}
 return `<svg class="qr" viewBox="-2 -2 ${n+4} ${n+4}" role="img" aria-label="קוד QR לכניסה" shape-rendering="crispEdges"><path fill="#14161B" d="${m.flatMap((r,y)=>r.map((d,x)=>d?`M${x} ${y}h1v1h-1z`:'')).join('')}"/></svg>`}

/* ---------- screens ---------- */
const V={};
V.welcome=()=>`<div class="screen"><div class="body hero-w">
 <div class="row" style="justify-content:flex-end">${langBtn()}</div>
 <img src="fitdar-wordmark-black.svg" alt="Fitdar" style="height:40px;align-self:center;margin-top:4px">
 <div class="welcome-art">
  <span class="radar" style="width:236px;height:236px"></span><span class="radar" style="width:166px;height:166px"></span><span class="radar" style="width:96px;height:96px;background:#EEF2FF"></span><span class="sweep"></span>
  <img src="fitdar-mark-blue.svg" alt="" style="width:52px;position:relative">
  <span class="wpin" style="top:14%;right:4%;--at:.4s"><i></i>פילאטיס · ₪80</span>
  <span class="wpin" style="top:30%;left:0;--at:3.3s"><i style="background:var(--blue)"></i>מאמנת אישית</span>
  <span class="wpin" style="bottom:18%;right:8%;--at:1.6s"><i></i>קרוספיט · 1.4 ק״מ</span>
  <span class="wpin" style="bottom:8%;left:8%;--at:2.4s"><i style="background:var(--blue)"></i>יוגה בגינה</span>
 </div>
 <h2 class="t" style="text-align:center;font-size:30px">מוצאים מקום להתאמן<br><span class="mark">שהוא בול אתם.</span></h2>
 <p class="sub" style="text-align:center;margin-bottom:18px">חדרי כושר, סטודיו ומאמנים לפי הסגנון, הקצב והשפה שלכם.</p>
 <div class="col" style="gap:10px">
  <button class="btn lime" data-act="signup">הרשמה</button>
  <button class="btn line" data-go="${S.role||'t'}-auth">כניסה</button>
 </div>
</div></div>${S.sheet}`;

/* Coming in: Apple, Google, a code by email, or email and password. */
const mailLogin=()=>`<p class="small" style="text-align:center;margin:0 0 12px">${S.way=='code'?'או עם קוד למייל':'או עם מייל וסיסמה'}</p>
 ${S.way=='code'?`${mailField()}
 <button class="btn" data-act="sendcode" ${S.busy?'disabled':''}>${S.busy=='code'?'שולחים…':'שלחו לי קוד למייל'}</button>`
 :`${mailFields()}${forgot}<button class="btn" data-act="mail" ${S.busy?'disabled':''}>${S.busy=='mail'?'רגע…':'כניסה'}</button>`}
 <button class="small b" style="display:block;margin:10px auto 0;color:var(--blue);min-height:44px" data-act="way:${S.way=='code'?'mail':'code'}">${S.way=='code'?'להמשיך עם סיסמה':'להמשיך עם קוד למייל'}</button>`;
/* signing up starts with one question, in a window of its own */
const signupSheet=()=>sheet('איך תרצו להצטרף?',`<div class="col" style="gap:10px;margin-top:14px">${[['t','heart','t-l','אני רוצה להתאמן','מקומות ומאמנים שמתאימים לכם'],['p','store','t-b','להיות שותף','לעסקים ולמאמנים שרוצים לקבל לקוחות']].map(([k,i,c,a,b])=>`<button class="card row pap" style="width:100%;text-align:start" data-act="join:${k}"><span class="tile ${c}" style="width:52px;height:52px;border-radius:16px">${ic(i)}</span><span class="col grow"><span class="b" style="font-size:18px">${a}</span><span class="small">${b}</span></span>${ic('chev')}</button>`).join('')}</div>
 <p class="small" style="text-align:center;margin:12px 0 0">כבר יש לכם חשבון? <button class="b" style="color:var(--blue);min-height:44px" data-go="t-auth">כניסה</button></p>`);
/* one page to come in; the side is picked on top */
const loginPage=r=>`<div class="screen"><div class="body">${back('welcome','כניסה',langBtn())}
 <h2 class="t">ברוכים הבאים</h2><p class="sub">${r=='t'?'נכנסים עם Apple, Google או מייל.':'ניהול הלקוחות, הכניסות והעסק שלכם.'}</p>
 <div class="seg" style="margin-bottom:16px">${[['t','מתאמנים'],['p','שותפים']].map(([k,l])=>`<button class="${r==k?'on':''}" data-act="side:${k}" aria-pressed="${r==k}">${l}</button>`).join('')}</div>
 ${social()}${mailLogin()}
 <p class="small" style="text-align:center;margin:10px 0 0">עוד אין לכם חשבון? <button class="b" style="color:var(--blue);min-height:44px" data-act="signup">הרשמה</button></p>
</div></div>${S.sheet}`;
V['t-auth']=()=>loginPage('t');
V['p-auth']=()=>WEB?webLogin():loginPage('p');
/* On the website there are no codes by email and no sign-up: a new business is sent with the form there. */
const webLogin=()=>S.waking?`<div class="screen"><div class="body" style="display:grid;place-items:center"><img src="fitdar-mark-blue.svg" alt="Fitdar" style="width:64px"></div></div>`
:`<div class="screen"><div class="body"><div class="top"><a class="ib" href="/#partners" aria-label="חזרה לאתר">${ic('back')}</a><div class="b" style="font-size:17px">כניסה לשותפים</div>${langBtn()}</div>
 <img src="fitdar-wordmark-black.svg" alt="Fitdar" style="height:34px;display:block;margin:18px auto 22px">
 <h2 class="t">ברוכים הבאים</h2><p class="sub">כאן מנהלים את העסק, ההזמנות והכספים שלכם. נכנסים עם החשבון שלכם מאפליקציית Fitdar.</p>
 ${social()}<p class="small" style="text-align:center;margin:0 0 12px">או עם מייל וסיסמה</p>${mailFields()}<button class="btn" data-act="mail" ${S.busy?'disabled':''}>${S.busy=='mail'?'רגע…':'כניסה'}</button>
 <p class="small" style="text-align:center;margin:18px 0 0">עוד לא שותפים? <a class="b" style="color:var(--blue);display:inline-block;padding:10px 0" href="/?lang=${S.ui}#apply">הגישו את העסק שלכם</a></p>
</div></div>${S.sheet}`;
/* signed in on the website, but no business belongs to this account */
V['p-none']=()=>`<div class="screen"><div class="body"><div class="top"><img class="wm" src="fitdar-wordmark-black.svg" alt="Fitdar">${langBtn()}</div>
 <h2 class="t" style="margin-top:18px">עוד אין עסק בחשבון הזה</h2><p class="sub"><span>מחוברים בתור</span> <bdi>${esc(S.user&&S.user.email||'')}</bdi></p>
 <div class="card"><div class="b">כבר הגשתם את העסק?</div><p class="small" style="margin:4px 0 0">אחרי שנאשר אותו נחבר אותו לחשבון הזה, והוא יופיע כאן. אם כבר אישרנו, כתבו לנו ונחבר אותו.</p><button class="btn sm" style="margin-top:12px" data-act="contact">יצירת קשר עם Fitdar</button></div>
 <div class="card" style="margin-top:12px"><div class="b">עוד לא הגשתם?</div><p class="small" style="margin:4px 0 12px">עונים על כמה שאלות באתר, ואנחנו חוזרים אליכם.</p><a class="btn sm ghost" href="/?lang=${S.ui}#apply">הגישו את העסק שלכם</a></div>
 <button class="btn ghost" style="margin-top:18px" data-act="logout">${ic('out')}יציאה</button>
</div></div>${S.sheet}`;
/* who someone is, in pieces: one at a time at sign-up, all together when editing */
const faceField=()=>{const ph=S.f.photo||S.user&&S.user.photo;return `<label class="face">${ph?`<img src="${esc(ph)}" alt="">`:`<span>${ic('cam')}</span>`}<b>${ph?'החלפת תמונה':'הוספת תמונה'}</b><input type="file" accept="image/*" data-photo aria-label="תמונת פרופיל"></label>
 ${S.err.photo?`<p class="ferr" style="text-align:center;margin:-8px 0 12px">${S.err.photo}</p>`:''}
`};
const nameField=()=>`${field('first','שם פרטי','autocomplete="given-name" maxlength="60"')}
 ${field('last','שם משפחה','autocomplete="family-name" maxlength="60"')}`;
const emailField=()=>{const fixed=S.user&&S.user.emailFixed;return field('email','מייל',`type="email" inputmode="email" autocomplete="email" autocapitalize="off" autocorrect="off" ${fixed?'readonly style="background:transparent;border-style:dashed"':''}`,!fixed)};
const phoneField=()=>field('phone','טלפון נייד','type="tel" inputmode="tel" autocomplete="tel" placeholder="050-0000000"',1);
const homeFields=()=>`<div class="card row pap" style="margin:4px 0 14px"><span class="col grow"><span class="b">לשתף מיקום במקום כתובת</span><span class="small">רק כשהאפליקציה פתוחה, ואפשר לכבות בכל רגע. המיקום נשאר בטלפון שלכם.</span></span>${sw(S.share,'share')}</div>
 ${S.loc.denied&&!S.share?`<p class="warn" style="margin:0 0 14px"><span>הטלפון חוסם את המיקום ל-Fitdar.</span> <button class="b" style="color:var(--blue);min-height:44px" data-act="locset">פתיחת ההגדרות</button></p>`:''}
 ${S.share&&S.scr=='join'?'':townField('city',S.share?'עיר (לא חובה)':'עיר')+field('addr',S.share?'רחוב ומספר (לא חובה)':'רחוב ומספר','autocomplete="street-address" maxlength="160"')}`;
const whoFields=()=>faceField()+nameField()+emailField()+phoneField()+homeFields();
const codeSheet=()=>sheet('הקוד בדרך אליכם',`<p style="margin:0 0 4px"><bdi class="b">${esc(S.code.email)}</bdi></p><p class="sub" style="margin:0 0 14px">כתבו כאן את הקוד מהמייל. אם יש במייל קישור, אפשר פשוט ללחוץ עליו באייפון הזה.</p>
 ${field('code','הקוד מהמייל','inputmode="numeric" autocomplete="one-time-code" maxlength="10"',1)}
 <button class="btn" data-act="visitok" ${S.busy?'disabled':''}>${S.busy=='code'?'בודקים…':'אישור'}</button>
 <button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="sendcode" ${S.busy?'disabled':''}>לשלוח קוד חדש</button>
 <p class="note" style="margin:12px 0 0">לא הגיע? בדקו גם בספאם.</p>`);
/* the owner of a business gives only the name and how to reach them */
V['t-details']=()=>`<div class="screen"><div class="body">${back(S.role=='p'?'p-profile':'t-profile','הפרטים שלי')}
 <h2 class="t">עריכת הפרופיל</h2><p class="sub">השינויים נשמרים בחשבון שלכם.</p>
 ${S.role=='p'?nameField()+emailField()+phoneField():`${whoFields()}
 <div class="field"><label for="f-bio">קצת עליי (לא חובה)</label><textarea id="f-bio" data-f="bio" maxlength="300"></textarea></div>
 <p class="note" style="margin:0 0 14px">${ic('lock')} התמונה והטלפון נראים רק לעסקים שהזמנתם אצלם.</p>`}
 <button class="btn" data-act="details" ${S.busy?'disabled':''}>${S.busy=='details'?'שומרים…':'שמירה'}</button>
</div></div>`;

const sportChips=()=>`<div class="chips wrap">${Object.entries(SPORTS).filter(([k])=>k!='other').map(([k,x])=>`<button class="chip pap ${S.sports.includes(k)?'on':''}" data-act="sport:${k}" aria-pressed="${S.sports.includes(k)}">${sportIc(k)}${x.name}</button>`).join('')}</div>`;
const goalChips=()=>`<div class="chips wrap">${Object.entries(GOALS).map(([k,x])=>`<button class="chip pap ${S.goals.includes(k)?'on':''}" data-act="goal:${k}" aria-pressed="${S.goals.includes(k)}">${S.goals.includes(k)?ic('check'):''}${x}</button>`).join('')}</div>`;
const LOC=[['live','לייב, כל עוד האפליקציה פתוחה','המרחקים מתעדכנים כשאתם זזים'],['open','פעם אחת, כשפותחים את האפליקציה','בלי מעקב אחרי זה'],['off','לא לשתף','המרחק נמדד ממרכז העיר']];
const areaFields=()=>`${townField('ct','איפה אתם מתאמנים?')}
 <div class="field"><label for="rd">מרחק: עד <span id="km">${S.km}</span> ק״מ</label><input id="rd" type="range" min="1" max="30" value="${S.km}" style="min-height:30px;border:0;padding:0;accent-color:#2B5CFF"></div>
 <label class="b" style="font-size:14px;display:block;margin:6px 0 8px">לשתף איתנו את המיקום?</label>
 <div class="card list pap" style="padding:0 16px">${LOC.map(([k,a,b])=>`<button class="it" style="width:100%;text-align:start" data-act="loc:${k}" role="radio" aria-checked="${S.loc.mode==k}"><span class="radio ${S.loc.mode==k?'on':''}"></span><span class="col grow"><span class="b">${a}</span><span class="small">${b}</span></span></button>`).join('')}</div>
 ${S.loc.denied?`<p class="warn" style="margin:10px 0 0"><span>האייפון חוסם את המיקום ל-Fitdar.</span> <button class="b" style="color:var(--blue);min-height:44px" data-act="locset">פתיחת ההגדרות</button></p>`:''}
 <p class="note" style="margin:8px 0 0">${ic('lock')} המיקום נשאר באייפון שלכם ולא נשלח אלינו.</p>`;
/* ---------- signing up: one question on each page ----------
 * The same for both sides. An account opens at the email step (or with Apple or Google on the first page);
 * whatever that account already knows is not asked again (planJoin). */
const step=()=>S.steps[S.step];
const need=k=>val(k)?'':'שדה חובה';
const mobile=()=>S.role=='p'?'bphone':'phone';
/* title, line under it, fields, and what is wrong with them */
const STEP={
 name:['איך קוראים לכם?',()=>S.role=='p'?'השם שלכם. את שם העסק נכתוב עוד רגע.':'השם שהעסק יראה כשתגיעו.',()=>nameField()+agreeTerms(),()=>({first:need('first'),last:need('last'),...mustAgree()})],
 email:['מה המייל שלכם?',()=>'נשלח קוד למייל כדי לוודא שהוא שלכם. אין צורך בסיסמה.',emailField,()=>({email:badEmail()})],
 phone:['מה מספר הנייד שלכם?',()=>S.role=='p'?'לצוות Fitdar, ולמי שמזמינים אצלכם ורוצים להתקשר. הוא לא מופיע בעמוד שלכם.':'רק עסקים שהזמנתם אצלם יראו אותו.',()=>S.role=='p'?bizPhone('טלפון נייד'):phoneField(),()=>({[mobile()]:phoneNumber(val(mobile()))?'':'כתבו מספר טלפון מלא'})],
 photo:['מוסיפים תמונה',()=>'כך יזהו אתכם בכניסה. רק עסקים שהזמנתם אצלם יראו אותה.',faceField,()=>({photo:S.f.photo||S.user&&S.user.photo?'':'צריך להוסיף תמונה'})],
 sports:['מה בא לכם לעשות?',()=>'בחרו כמה שרוצים. נתאים לכם המלצות.',()=>sportChips()],
 goals:['מה המטרה שלכם?',()=>'אפשר לבחור עד 3.',()=>goalChips()],
 where:['איפה אתם גרים?',()=>'כותבים כתובת או משתפים מיקום, ונראה לכם מה קרוב.',homeFields,()=>S.share?{}:{city:badTown('city'),addr:need('addr')}],
 friend:['חבר/ה הזמינו אתכם?',()=>'יש לכם קוד? כתבו אותו, ושניכם תקבלו ₪20 קרדיט אחרי האימון הראשון. אין קוד? פשוט ממשיכים.',()=>field('friend','קוד מחבר/ה (לא חובה)','autocapitalize="characters" autocomplete="off" maxlength="12"',1)],
 langs:['אילו שפות אתם מדברים?',()=>'סמנו את כל השפות שאתם מדברים. תראו רק מקומות שנותנים שירות לפחות באחת מהן.',()=>langChips('lang',S.langs)],
 watch:['מתאמנים עם שעון?',()=>'חברו אותו ונספור כל אימון: גם הריצה של הבוקר נכנסת לרצף ול-XP.',()=>`${devList()}<p class="note" style="margin-top:12px">${ic('lock')} אנחנו רק קוראים נתונים ולא משתפים אותם עם עסקים בלי אישור שלכם.</p>`],
 bkind:['מה הכי מתאר אתכם?',()=>'השאלות הבאות מותאמות לבחירה הזאת.',()=>kindCards(),()=>({bkind:S.biz.kind?'':'בחרו אחת מהאפשרויות'})],
 niche:['במה אתם מתמחים?',()=>'מקלידים ובוחרים מהרשימה. אפשר לבחור כמה.',()=>nicheField(),()=>({niche:S.biz.niches.length?'':'בחרו לפחות תחום אחד'})],
 biz:['איך קוראים לעסק?',()=>'אם אתם מאמנים לבד, כתבו את השם שלכם.',()=>bizName1(),()=>({bname:need('bname')})],
 bteam:['כמה אנשים בצוות?',()=>'כולל אתכם. לכל אחד פרופיל משלו, עם תעודה למי שמאמן.',()=>`${teamCount()}<p class="note" style="margin:14px 0 0">את הפרופילים ממלאים אחר כך. העמוד יעלה אחרי שכולם מולאו.</p>`],
 bwhere:['איפה מתאמנים אצלכם?',()=>'כך מתאמנים ימצאו אתכם.',()=>placeFields(),()=>badPlace()],
 bhours:['מתי מתאמנים אצלכם?',()=>'הפעילו את הימים שבהם אתם מאמנים ובחרו שעות.',()=>hoursList(),()=>({hours:(S.biz.hours||[]).some(Boolean)?'':'בחרו לפחות יום אחד'})],
 blangs:['באילו שפות אתם נותנים שירות?',()=>'סמנו את כל השפות. רק מתאמנים שמדברים לפחות אחת מהן יראו אתכם.',()=>langChips('blang',S.blangs)]};
V.join=()=>{const k=step(),[title,sub,body]=STEP[k],last=S.step==S.steps.length-1,first=k=='name'&&!S.user;return `<div class="screen"><div class="body ask">${back('welcome',S.role=='p'?'שותפים':'מתאמנים',langBtn())}
 <div class="steps" role="progressbar" aria-valuemin="1" aria-valuemax="${S.steps.length}" aria-valuenow="${S.step+1}">${S.steps.map((_,i)=>`<i class="${i<=S.step?'on':''}"></i>`).join('')}</div>
 <div class="q"><h2 class="t">${title}</h2><p class="sub">${sub()}</p>${body()}
 <button class="btn" style="margin-top:14px" data-act="next" ${S.busy?'disabled':''}>${S.busy=='code'?'שולחים…':['details','biz','onb'].includes(S.busy)?'שומרים…':last?'סיימנו, יאללה':'המשך'}</button>
 ${first?`<p class="small" style="text-align:center;margin:18px 0 12px">או נרשמים מהר יותר עם</p>${social()}<p class="small" style="text-align:center;margin:0">כבר יש לכם חשבון? <button class="b" style="color:var(--blue);min-height:44px" data-go="${S.role}-auth">כניסה</button></p>`:''}
 ${first&&S.role=='p'?'<p style="text-align:center;margin:14px 0 0"><span class="pill">3 החודשים הראשונים חינם</span></p><button class="small b" style="display:block;color:var(--blue);min-height:44px;margin:0 auto" data-act="fees">כמה זה עולה?</button>':''}
</div></div></div>${S.sheet}`};
/* the pages for this person, starting from the first one that is still open */
function planJoin(){
 const u=S.user,r=S.role=S.side=S.role||'t';
 if(r=='p'&&(S.biz.id!==null||!S.bizNew)){editBiz(null);S.bizNew=true}
 if(u)for(const [k,v] of Object.entries({first:u.first,last:u.last,phone:u.phone.replace(/^\+972/,'0'),bphone:u.phone.replace(/^\+972/,'0'),email:u.email,city:(townOf(u.city)||{}).he,addr:u.address,bio:u.bio}))if(!S.f[k])S.f[k]=v||'';
 const known=u?{name:r=='t'&&complete(u),friend:complete(u),email:u.email,phone:u.phone,photo:u.photo,where:u.city&&u.address||u.shareLocation}:{};
 S.steps=JOIN[r].filter(k=>!known[k]);
 S.step=u&&S.steps[0]=='name'&&val('first')&&val('last')&&S.ok[tick()]?1:0;
}
function nextStep(){
 const k=step(),wrong=STEP[k][3];
 if(S.busy||wrong&&!check(wrong()))return;
 if(k=='langs'){S.langsSet=true;savePrefs()}
 if(k=='email'&&!S.user)return sendCode();
 if(k=='bteam')S.biz.facts['team.size']??=1;
 /* whoever works alone has no team, and days and hours are asked when there is a place to come to */
 if(k=='bkind'||k=='bwhere')S.steps=JOIN.p.filter(x=>S.steps.includes(x)||x=='bteam'||x=='bhours').filter(x=>x=='bteam'?S.biz.kind!='pt':x!='bhours'||!online());
 if(k=='bwhere')S.biz.hours??=DAY_NAMES.map(()=>null);
 if(S.role=='p'?S.step==S.steps.length-1:k==S.steps.filter(x=>['name','email','phone','photo','where','friend'].includes(x)).pop()){
  if(!S.user)return toast('זו תצוגה לדוגמה. נרשמים כדי לשמור',true);
  if(S.role=='p'&&!S.user.phone)S.f.phone=val('bphone');
  return postDetails()}
 if(S.step==S.steps.length-1)return finishOnb();
 forward();
}
function forward(){S.step++;S.err={};S.sheet='';render();phone.querySelector('.body').scrollTop=0}

V['t-devices']=()=>{const any=onCount();return `<div class="screen"><div class="body">${back('t-profile','שעון ואפליקציות')}
 <h2 class="t">כל אימון נספר</h2><p class="sub">חברו את השעון או האפליקציה שלכם. אימונים מהם נכנסים לרצף, ל-XP ולסיכום השבועי.</p>
 ${devList()}
 <h3 class="st">מה מסונכרן</h3>
 <div class="card list">${[['pulse','אימונים','סוג, משך ומרחק'],['heart','דופק','דופק באימון ודופק במנוחה'],['moon','שינה','הלילה האחרון, אם השעון מודד שינה'],['trophy','XP ורצף','10 XP על כל 10 דקות אימון']].map(([i,a,b])=>`<div class="it"><span class="tile t-p" style="width:44px;height:44px;border-radius:12px">${ic(i)}</span><span class="col"><span class="b">${a}</span><span class="small">${b}</span></span></div>`).join('')}</div>
 <p class="note" style="margin-top:12px">${ic('lock')} ${any} מחוברים. אפשר לנתק בכל רגע. הנתונים לא מועברים לעסקים בלי אישור.</p>
</div>${tTabs('t-profile')}</div>`};

/* from real workouts only: weeks in a row with a workout (this week may still be empty), and XP */
function streak(){
 const d=new Date(),sunday=i=>new Date(d.getFullYear(),d.getMonth(),d.getDate()-d.getDay()-7*i).getTime(),did=i=>S.w.workouts.some(x=>x.start>=sunday(i)&&x.start<sunday(i-1));
 let i=did(0)?0:1,n=0;while(did(i)){n++;i++}return n;
}
const totalXp=()=>S.w.workouts.reduce((n,x)=>n+xp(x),0);
/* badges: counted from the workouts we have (the last 4 weeks). Once earned, a badge stays: its id is kept in the prefs */
const kmOf=t=>()=>S.w.workouts.filter(x=>sportName(x.type)==t).reduce((n,x)=>n+(x.km||0),0);
const countOf=(...t)=>()=>S.w.workouts.filter(x=>t.includes(sportName(x.type))).length;
const startsAt=ok=>()=>S.w.workouts.filter(x=>ok(new Date(x.start).getHours())).length;
function bestWeek(){const w={};for(const x of S.w.workouts){const d=new Date(x.start),k=new Date(d.getFullYear(),d.getMonth(),d.getDate()-d.getDay()).getTime();(w[k]??=new Set()).add(d.getDay())}return Math.max(0,...Object.values(w).map(s=>s.size))}
const BADGES=[
 {id:'first',name:'אימון ראשון',how:'מסיימים אימון אחד, מכל סוג.',goal:1,now:()=>S.w.workouts.length},
 {id:'streak',name:'4 שבועות ברצף',how:'אימון אחד לפחות בכל שבוע, 4 שבועות ברצף.',goal:4,now:streak},
 {id:'places',name:'3 מקומות שונים',how:'מתאמנים ב-3 מקומות שונים דרך Fitdar.',goal:3,now:()=>0}, /* counts once booking opens */
 {id:'run',name:'50 ק״מ ריצה',how:'רצים 50 ק״מ בסך הכול ב-4 שבועות.',goal:50,now:kmOf('ריצה')},
 {id:'dawn',name:'אימון זריחה',how:'מתחילים אימון בין 4:00 ל-7:00 בבוקר.',goal:1,now:startsAt(h=>h>=4&&h<7)},
 {id:'night',name:'אימון לילה',how:'מתחילים אימון אחרי 21:00.',goal:1,now:startsAt(h=>h>=21)},
 {id:'week',name:'5 ימים בשבוע',how:'מתאמנים ב-5 ימים שונים באותו שבוע.',goal:5,now:bestWeek},
 {id:'strength',name:'10 אימוני כוח',how:'10 אימוני כוח ב-4 שבועות.',goal:10,now:countOf('אימון כוח')},
 {id:'swim',name:'5 אימוני שחייה',how:'5 אימוני שחייה ב-4 שבועות.',goal:5,now:countOf('שחייה')},
 {id:'ride',name:'100 ק״מ רכיבה',how:'רוכבים 100 ק״מ בסך הכול ב-4 שבועות.',goal:100,now:kmOf('רכיבה')},
 {id:'calm',name:'5 יוגה או פילאטיס',how:'5 אימוני יוגה או פילאטיס ב-4 שבועות.',goal:5,now:countOf('יוגה','פילאטיס')},
 {id:'mix',name:'3 ענפי ספורט',how:'3 סוגי אימון שונים ב-4 שבועות.',goal:3,now:()=>new Set(S.w.workouts.map(x=>sportName(x.type)).filter(n=>n!='אימון')).size},
];
const gotBadge=b=>S.badges.includes(b.id)||b.now()>=b.goal;
function keepBadges(){const got=BADGES.filter(gotBadge).map(b=>b.id);if(S.user&&got.length>S.badges.length){S.badges=got;savePrefs()}}
/* a round medal with the two radar arcs of our logo, and the number on a tag that leans like the logo's f */
function badgeArt(b,size=''){const a=FITDAR_BADGES[b.id],on=gotBadge(b),w=a.num?22+a.num.length*11:0;
 return `<span class="bdgart ${size} ${on?'':'off'}"><svg viewBox="0 0 130 130" aria-hidden="true"><defs><linearGradient id="bg-${b.id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a.bg[0]}"/><stop offset="1" stop-color="${a.bg[1]}"/></linearGradient><clipPath id="bdg-disc"><circle cx="58" cy="72" r="45"/></clipPath></defs>
 <circle cx="58" cy="72" r="51" fill="#fff" stroke="${a.rim}" stroke-width="4.5"/><path d="M85.2 13.7A64 64 0 0 1 116.3 44.8M91.5 4.2A76 76 0 0 1 125.8 38.5" transform="translate(-1 1)" fill="none" stroke="${a.rim}" stroke-width="6" stroke-linecap="round"/>
 <g clip-path="url(#bdg-disc)"><path d="M10 24h96v96H10Z" fill="url(#bg-${b.id})"/><g transform="translate(1.6 10) scale(.94)">${a.art}</g></g>
 ${a.num?`<g transform="translate(58 114) skewX(-12)"><rect x="${-w/2}" y="-13" width="${w}" height="26" rx="8" fill="${a.tag[0]}" stroke="#fff" stroke-width="3.5"/><text y="7" text-anchor="middle" font-size="20" font-weight="900" fill="${a.tag[1]}">${a.num}</text></g>`:''}</svg>${on?'':`<i role="img" aria-label="עוד לא הושג">${ic('lock')}</i>`}</span>`}
const badgeTile=b=>`<button class="bdg ${gotBadge(b)?'':'off'}" data-act="badge:${b.id}">${badgeArt(b)}<span>${b.name}</span></button>`;
function badgeSheet(b){const on=gotBadge(b),n=Math.min(b.goal,Math.floor(b.now()));
 return sheet(b.name,`<div style="text-align:center">${badgeArt(b,'big')}<p class="sub" style="margin:0 0 14px">${b.how}</p>${on?`<span class="pill">${ic('check')}הושג</span>`:`<div class="meter"><b style="width:${n/b.goal*100}%"></b></div><p class="small" style="margin:8px 0 0">${n} מתוך ${b.goal}</p>`}</div><button class="btn" style="margin-top:18px" data-act="close">סגירה</button>`)}
const daysDone=()=>{const d=new Date(),sunday=new Date(d.getFullYear(),d.getMonth(),d.getDate()-d.getDay()).getTime();return new Set(S.w.workouts.filter(x=>x.start>=sunday).map(x=>new Date(x.start).getDay()))};
const greeting=()=>{const h=new Date().getHours();return h<5?'לילה טוב':h<12?'בוקר טוב':h<18?'צהריים טובים':'ערב טוב'};
const placesState=()=>S.places===undefined?'<p class="sub">טוענים…</p>':S.places===null?'<div class="card"><div class="b">לא הצלחנו לטעון את המקומות</div><button class="btn sm" style="margin-top:12px" data-act="reload">לנסות שוב</button></div>':'<div class="card"><div class="b">עוד אין כאן מקומות</div><p class="small" style="margin:4px 0 0">עסק חדש יופיע כאן ובמפה ברגע שהוא מצטרף.</p></div>';
const farAway=()=>`<div class="card"><div class="b">אין מקומות במרחק שבחרתם</div><p class="small" style="margin:4px 0 12px"><span>עכשיו מחפשים עד ${S.km} ק״מ.</span></p><button class="btn sm" data-act="area">שינוי המרחק</button></div>`;
V['t-home']=()=>{const g=onCount(),last=S.w.workouts[0],n=streak(),days=daysDone(),fits=places(),near=fits.filter(p=>!p.kind&&inReach(p)).sort(likeMe),long=fits.filter(p=>p.kind&&inReach(p)).sort(likeMe);
 return `<div class="screen"><div class="body">
 <div class="top"><img class="wm" src="fitdar-wordmark-black.svg" alt="Fitdar"><div class="acts"><button class="ib" aria-label="התראות" data-act="notif">${ic('bell')}${unread()?'<span class="dot"></span>':''}</button></div></div>
 <h2 class="t"><span>${greeting()}</span>, <bdi>${S.user?esc(S.user.first)||myName():'אורח/ת'}</bdi></h2><p class="sub">${new Date().toLocaleDateString(LOCALE[S.ui],{weekday:'long',day:'numeric',month:'long'})}</p>
 <div class="duo"><div>
 <div class="streak"><div class="row"><span class="tile t-k" style="width:48px;height:48px;border-radius:14px">${ic('fire')}</span><span class="col grow"><span class="b" style="font-size:19px">${n==1?'רצף של שבוע אחד':`רצף של ${n} שבועות`}</span><span style="font-size:14px">${n?days.size?'התאמנתם השבוע, הרצף נשמר':'אימון אחד השבוע שומר עליו':'האימון הראשון שלכם יתחיל אותו'}</span></span><span class="b">${totalXp()} XP</span></div>
 <div class="wk">${DAY_NAMES.map((_,i)=>`<span class="${days.has(i)?'d':''}">${dayTag(i)}</span>`).join('')}</div></div>
 </div><div>
 ${g?`<h3 class="st">מהשעון שלך</h3><div class="card row">${last?watchRow(last):`<span class="small">מחובר. האימון הבא שלך יופיע כאן.</span>`}</div>`:''}
 ${homeBooking()}
 <button class="card row" data-go="t-now" style="width:100%;margin-top:16px;text-align:start;border:2px solid var(--blue)"><span class="tile t-b" style="width:48px;height:48px;border-radius:14px">${ic('bolt')}</span><span class="col grow"><span class="b" style="font-size:17px">פנוי עכשיו</span></span>${ic('chev')}</button>
 </div></div>
 <h3 class="st">מתאים לכם, וקרוב <button data-go="t-map" style="min-height:44px">למפה</button></h3>
 ${S.user&&!allPlaces().length?placesState():!fits.length?noMatch():!near.length?farAway():`<div class="hs">${near.slice(0,8).map(p=>`<button class="pc" data-place="${p.id}" style="text-align:start"><span class="cover ${p.cls}" style="display:grid">${p.img?`<img src="${esc(p.img)}" alt="">`:p.ini?`<b style="font-size:34px">${p.ini}</b>`:sportIc(p.sport)}${kmText(p)?`<span class="pill w">${kmText(p)}</span>`:''}</span><span class="in col"><span class="b">${p.name}</span><span class="small">${p.cat}</span><span class="row" style="gap:6px;margin-top:4px">${rating(p)}</span>${p.price?`<span class="small"><span class="b" style="color:var(--ink)">${p.from?`מ־${nis(p.price)}`:nis(p.price)}</span> <span>${per(p)}</span></span>`:''}${isPaused(p)?`<span style="margin-top:6px">${pausedPill}</span>`:''}</span></button>`).join('')}</div>`}
 ${long.length?`<h3 class="st">קורסים וליווי לאורך זמן</h3>${long.map(placeRow).join('')}`:''}
</div>${tTabs('t-home')}</div>${S.sheet}`};

const searchTop=map=>`<div class="field" style="margin:0 0 10px;position:relative" ${map?'data-go="t-search"':''}><input id="sq" aria-label="חיפוש" value="${esc(S.query)}" ${map?'readonly':''} placeholder="מה בא לכם? פילאטיס, מאמן, שחייה…" style="padding-inline-start:46px;border:0"><span style="position:absolute;inset-inline-start:14px;top:15px;color:var(--mute)">${ic('search')}</span></div>
 <div class="chips"><button class="chip" data-go="t-now" style="background:var(--blue);color:#fff">${ic('bolt')}עכשיו</button>${[['all','הכול'],['pt','מאמנים אישיים'],['gym','חדרי כושר וסטודיו'],['course','קורסים'],['online','אונליין']].map(([k,l])=>`<button class="chip ${S.tab==k?'on':''}" data-act="tab:${k}">${l} <span style="opacity:.6">${places().filter(p=>hasTab(p,k)).length}</span></button>`).join('')}</div>`;
/* the text search works in any app language */
const found=p=>{const q=S.query.trim().toLowerCase();return !q||[p.name,p.cat,p.area,sportOf(p.sport).name,...(p.live?[sportsText(p.biz),...p.biz.listings.map(l=>l.name)]:[]),...whatIs(p)].some(t=>(t+' '+tr(t)).toLowerCase().includes(q))};
const inTab=()=>places().filter(p=>hasTab(p,S.tab)&&found(p)).map(p=>asTab(p,S.tab));
const onMap=()=>inTab().filter(p=>p.lat!=null&&p.kind!='online').sort(nearest);
const noMatch=()=>`<div class="card"><div class="b">עוד אין כאן מקומות בשפות שבחרתם</div><p class="small" style="margin:4px 0 12px">מקומות חדשים מצטרפים כל הזמן. אפשר גם להוסיף שפה.</p><button class="btn sm" data-act="langs">השפות שלי</button></div>`;
const results=()=>{
 if(S.user&&!allPlaces().length)return `<div style="margin-top:14px">${placesState()}</div>`;
 const fits=inTab().sort(nearest),typed=S.query.trim(),near=typed?fits:fits.filter(inReach),away=typed?[]:fits.filter(p=>!inReach(p));return `
 <div class="row" style="justify-content:space-between;margin:14px 0 10px"><span class="small b">${near.length==1?'מקום אחד':`${near.length} מקומות`}</span><span class="small">מיון: הכי קרוב</span></div>
 ${near.map(placeRow).join('')||(typed?`<div class="card"><div class="b">לא מצאנו מקום כזה</div><p class="small" style="margin:4px 0 0">נסו מילה אחרת או סוג אימון.</p></div>`:away.length?farAway():noMatch())}
 ${S.user?'':'<p class="note" style="margin-top:12px">שותפים מאומתים מופיעים ראשונים. דירוגים רק ממי שהזמין דרך Fitdar.</p>'}
 ${away.length?`<h3 class="st"><span>רחוק יותר מ-${S.km} ק״מ</span> <button data-act="area" style="min-height:44px">שינוי</button></h3>${away.map(placeRow).join('')}`:''}`};
const mapNote=()=>inApp()?'':'<span class="small">המפה החיה מופיעה באפליקציה באייפון</span>';
const picked=()=>{const L=onMap(),sel=L.find(p=>p.id==S.pin);return sel?`<button class="card row" data-place="${sel.id}" style="width:100%;text-align:start"><bdi class="b grow" style="font-size:17px">${sel.name}</bdi>${ic('chev')}</button>`:L.length?'<div class="card small">לוחצים על אייקון במפה כדי לראות את השם</div>':S.user&&!allPlaces().length?placesState():noMatch()};
V['t-search']=()=>`<div class="screen"><div class="body">
 <div class="top"><h2 class="t" style="margin:0">חיפוש</h2><div class="acts"><button class="ib" aria-label="מיקום ומרחק" data-act="area">${ic('filter')}</button><button class="ib tomap" data-go="t-map" aria-label="מפה">${ic('map')}</button></div></div>
 ${searchTop()}
 <div id="res">${results()}</div>
</div><div class="mapside"><div id="map">${mapNote()}</div><div id="picked">${picked()}</div></div><button class="btn sm tomap" data-go="t-map" style="position:absolute;bottom:104px;left:50%;transform:translateX(-50%);background:var(--ink);border-radius:99px;box-shadow:0 8px 20px -8px #000">${ic('map')}מפה</button>${tTabs('t-search')}</div>`;

/* Only sport icons on the map. A tap on one shows the name of the business, never a price: it can have several services. S.pin is the tapped one. */
/* the iPhone app draws Apple's map over #map (src/PlacesMap.tsx); syncMap() tells it where and which pins */
V['t-map']=()=>{const L=onMap();return `<div class="screen"><div class="body mapbody">
 <div style="padding:0 14px 10px">${searchTop(1)}</div>
 <div id="map">${mapNote()}</div>
 <div style="padding:10px 14px 12px"><div class="row" style="justify-content:space-between;margin-bottom:8px"><span class="pill w">${L.length==1?'מקום אחד':`${L.length} מקומות`}</span><button class="btn sm" data-go="t-search" style="background:var(--ink);border-radius:99px">${ic('list')}רשימה</button></div>${picked()}</div>
</div>${tTabs('t-search')}</div>`};
const HAIFA={lat:32.794,lng:34.9896};
let mapOn=false;
function syncMap(){
 const at=['t-map','t-search'].includes(S.scr)&&!S.sheet&&document.getElementById('map'),box=at&&at.offsetWidth&&at; /* on a phone the search has no map beside it */
 if(!box){if(mapOn)native({type:'map:hide'});mapOn=false;return}
 mapOn=true;const b=box.getBoundingClientRect(),L=onMap(),sel=L.find(p=>p.id==S.pin);
 native({type:'map:show',map:{rect:{x:b.left,y:b.top,width:b.width,height:b.height},selected:sel?sel.id:null,center:here()||L[0]&&{lat:L[0].lat,lng:L[0].lng}||HAIFA,showMe:!!S.loc.here,arabic:S.ui=='ar',
  pins:L.map(p=>({id:p.id,lat:p.lat,lng:p.lng,name:p.live?p.biz.name:tr(p.name),icon:(SPORTS[p.sport]||SPORTS.other).icon,color:PIN[p.cls][0],ink:PIN[p.cls][1]}))}});
}

const NOW=[
 {p:'box',what:'קרוספיט ערב',start:'20:00',in:'בעוד 15 דק׳',left:2,of:14,price:65},
 {p:'galim',what:'פילאטיס מכשירים',start:'20:15',in:'בעוד 30 דק׳',left:1,of:8,price:80},
 {p:'dana',what:'אימון אישי בפארק',start:'20:30',in:'בעוד 45 דק׳',left:1,of:1,price:180},
 {p:'yoga',what:'יוגה רכה לפני שינה',start:'20:45',in:'בעוד שעה',left:6,of:12,price:55},
 {p:'omar',what:'אימון כוח אונליין',start:'21:00',in:'בעוד שעה ורבע',left:4,of:10,price:60},
 {p:'yam',what:'שחייה חופשית',start:'21:15',in:'בעוד שעה וחצי',left:9,of:20,price:40},
 {p:'box',what:'קרוספיט מאוחר',start:'21:30',in:'בעוד שעה ו-45',left:5,of:14,price:65}];
const nowSuits=n=>{const p=PLACES.find(p=>p.id==n.p);return suits(p)&&!isPaused(p)};
/* until when: in an hour, in two, or any hour they choose; a time already past means tomorrow morning, so: midnight */
const untilMins=()=>{const w=S.win||2,n=nowMins();if(w<3)return n+w*60;const t=S.until?mins(S.until):1439;return t>n?t:1439};
const nowResults=()=>{const until=untilMins(),open=openNow(),classes=classesUntil(until);return `
 <h3 class="st">מתחיל בקרוב <span class="small">עד ${clock(until)}</span></h3>
 ${classes.map(({p,l,at})=>{const m=mins(at)-nowMins();return `<button class="card row" data-place="${p.id}" style="width:100%;text-align:start">${thumb(p,52)}<span class="col grow"><span class="b">${esc(l.name)}</span><span class="small"><span>${p.name}</span>${kmText(p)?` · <span>${kmText(p)}</span>`:''}</span></span><span class="col" style="align-items:flex-end"><span class="b" style="font-size:20px">${at}</span><span class="small" style="color:var(--blue);font-weight:700">${m<60?`בעוד ${m} דק׳`:''}</span><span class="small"><span>${paid(l.price_agorot)}</span> <span>${priceFor(l)}</span></span></span></button>`}).join('')||'<div class="card"><div class="b">אין אימונים שמתחילים עד אז</div><p class="small" style="margin:4px 0 0">נסו שעה מאוחרת יותר.</p></div>'}
 <h3 class="st">פתוח עכשיו</h3>
 ${open.map(p=>`<button class="card row" data-place="${p.id}" style="width:100%;text-align:start">${thumb(p,52)}<span class="col grow"><span class="b">${p.name}</span><span class="small"><span>${p.cat}</span>${kmText(p)?` · <span>${kmText(p)}</span>`:''}</span></span><span class="pill">עד ${clock(openUntil(p.biz))}</span></button>`).join('')||'<div class="card"><div class="b">אין כרגע מקום פתוח באזור שלכם</div><p class="small" style="margin:4px 0 12px">אפשר להגדיל את המרחק.</p><button class="btn sm" data-act="area">שינוי המרחק</button></div>'}`};
const liveNow=()=>`<div class="screen"><div class="body">${back('t-home','פנוי עכשיו')}
 <div class="row" style="gap:10px;margin-bottom:6px"><span class="tile t-b" style="width:52px;height:52px;border-radius:16px">${ic('bolt')}</span><span class="col grow"><span class="b" style="font-size:22px">עכשיו ${clock(nowMins())}</span><span class="small">עד מתי מתאים לכם להתחיל?</span></span></div>
 <div class="seg" style="margin:12px 0">${[[1,'בשעה הקרובה'],[2,'עד שעתיים'],[3,'שעה אחרת']].map(([k,l])=>`<button class="${(S.win||2)==k?'on':''}" data-act="win:${k}">${l}</button>`).join('')}</div>
 ${S.win==3?`<div class="field"><label for="until">עד איזו שעה?</label><input id="until" type="time" value="${S.until||'23:00'}"></div>`:''}
 <div id="now">${S.places&&S.places.length?nowResults():placesState()}</div>
</div>${tTabs('t-search')}</div>`;
V['t-now']=()=>{if(S.user)return liveNow();const win=S.win||2,L=NOW.filter((n,i)=>win==1?i<3:true).filter(nowSuits);return `<div class="screen"><div class="body">${back('t-home','פנוי עכשיו')}
 <div class="row" style="gap:10px;margin-bottom:6px"><span class="tile t-b" style="width:52px;height:52px;border-radius:16px">${ic('bolt')}</span><span class="col grow"><span class="b" style="font-size:22px">עכשיו 19:45</span><span class="small">מה מתחיל בקרוב ויש בו מקום</span></span></div>
 <div class="seg" style="margin:12px 0">${[[1,'בשעה הקרובה'],[2,'עד שעתיים'],[3,'עד 23:00']].map(([k,l])=>`<button class="${win==k?'on':''}" data-act="win:${k}">${l}</button>`).join('')}</div>
 <div class="chips" style="margin-bottom:12px">${['עד 5 ק״מ','הכול','סטודיו וחדר כושר','מאמנים','אונליין'].map((x,i)=>`<span class="chip ${i==1?'on':''}">${x}</span>`).join('')}</div>
 ${L.map(n=>{const p=PLACES.find(x=>x.id==n.p);return `<div class="card"><div class="row">${thumb(p,52)}<span class="col grow"><span class="b">${n.what}</span><span class="small">${p.name} · ${p.tab=='online'?'אונליין':p.km+' ק״מ'}</span></span><span class="col" style="align-items:flex-end"><span class="b" style="font-size:20px">${n.start}</span><span class="small" style="color:var(--blue);font-weight:700">${n.in}</span></span></div>
 <div class="row" style="margin-top:12px;gap:8px"><span class="pill ${n.left<=2?'':'g'}">${n.left==1?'מקום אחרון':`נשארו ${n.left} מקומות`}</span><span class="small grow"><span>${nis(n.price)}</span> <span>לאימון</span></span><button class="btn sm" data-act="quick:${n.p}">הזמנה מהירה</button></div></div>`}).join('')||noMatch()}
 <p class="note" style="margin-top:12px">ההזמנה המהירה משתמשת בכרטיס השמור. אימון שמתחיל בפחות מ-8 שעות: ביטול חינם רק עד 30 דקות אחרי ההזמנה.</p>
</div>${tTabs('t-search')}</div>${S.sheet}`};
function quickSheet(id){const n=NOW.find(x=>x.p==id),p=PLACES.find(x=>x.id==id);return `<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="הזמנה מהירה"><div class="grab"></div>
 <div class="row">${thumb(p,52)}<span class="col grow"><span class="b" style="font-size:19px">${n.what}</span><span class="small">${p.name} · היום ${n.start} · ${n.in}</span></span></div>
 <div class="card sum" style="background:var(--paper);margin-top:14px"><div class="it"><span>אימון</span><span>${nis(n.price)}</span></div><div class="it"><span>כרטיס שמור •••• 4821</span><span class="small">Grow · חיוב אחרי האימון</span></div><div class="it tot"><span>לתשלום</span><span>${nis(n.price)}</span></div></div>
 <p class="note" style="margin:10px 0 8px">האימון מתחיל בפחות מ-8 שעות: ביטול חינם רק ב-30 הדקות הראשונות אחרי ההזמנה. אחר כך 50%, לא מגיעים: 100%.</p>
 <label class="row small" style="gap:10px;margin:0 0 14px;color:var(--ink)"><input type="checkbox" checked style="width:22px;height:22px;accent-color:#2B5CFF"><span>מסכים/ה ל<button class="b" style="color:var(--blue);text-decoration:underline" data-act="terms">תנאי הביטול וההחזרים</button></span></label>
 <button class="btn lime" data-act="quickok">שליחת בקשה · ${nis(n.price)}</button></div></div>`}
const DAY_NAMES=['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'];
/* a weekday in a narrow column: the whole name in Hebrew and Arabic, where it fits; the usual short form in Russian and English */
const dayTag=i=>rtl()?DAY_NAMES[i]:new Date(2026,1,1+i).toLocaleDateString(LOCALE[S.ui],{weekday:'short'});
/* One-on-one: nobody picks an hour. The customer sends a request, and the coach has 24 hours to answer. Our server has the same rule: is_personal in migration 016. */
const oneOnOne=(p,l)=>l.kind=='online'||(l.group_size||((p.live?p.biz.kind:p.type)=='pt'||l.mode=='online'?1:2))==1;
/* Before the first training with a coach there is always an intro call, at the price the coach set (0 is free). null: not set yet. */
const introOf=b=>{const n=(b.facts||{})['intro.price'];return typeof n=='number'?Math.round(n*100):null};
const introPaid=n=>n?paid(n):'חינם';
const timesText=l=>(l.times||[]).map(t=>`${DAY_NAMES[t.day]} ${esc(t.at)}`);
const gallery=p=>p.live?[...new Set([p.item&&p.item.photo,...(p.biz.photos||[])].filter(Boolean))]:[];
const placeTop=p=>`<div class="cover hero ${p.cls}" style="height:230px">${gallery(p).length?`<div class="gal">${gallery(p).map(u=>`<img src="${esc(u)}" alt="">`).join('')}</div>${gallery(p).length>1?`<span class="pill w">${ic('cam')}${gallery(p).length}</span>`:''}`:p.ini?`<b style="font-size:64px">${p.ini}</b>`:sportIc(p.sport)}
  <button class="ib" data-act="back:t-search" aria-label="חזרה" style="position:absolute;top:52px;inset-inline-start:16px">${ic('back')}</button>
  <span style="position:absolute;top:52px;inset-inline-end:16px;display:flex;gap:8px"><button class="ib" aria-label="שיתוף" data-act="shareplace">${ic('share')}</button><button class="ib ${S.saved.includes(p.id)?'saved':''}" aria-label="שמירה" aria-pressed="${S.saved.includes(p.id)}" data-act="save1:${p.id}">${ic('heart')}</button></span></div>`;
/* training one on one with someone new: the same few rules on the page and before booking */
const SAFETY=[['pin','נפגשים קודם במקום ציבורי','סטודיו, חדר כושר, פארק או חוף עם עוד אנשים מסביב.'],['home','לא בבית, לא שלכם ולא של המאמן/ת','לפחות עד שנפגשתם כבר ואתם מרגישים בנוח.'],['msg','מספרים למישהו','עם מי אתם מתאמנים, איפה ומתי זה נגמר.'],['shield','בודקים לפני','מסתכלים על התעודות ועל הביקורות בעמוד.'],['alert','לא נעים? עוצרים','אפשר להפסיק ולעזוב בכל רגע, בלי להסביר. במצב חירום מתקשרים 100.'],['users','מתחת לגיל 18','מתאמנים רק באישור הורה, ועדיף שההורה נוכח.']];
const NO_LIABILITY='Fitdar מחברת בין מתאמנים למאמנים ואינה צד לאימון. האימון והמפגש הם באחריות המתאמן והמאמן בלבד, ו-Fitdar לא אחראית למה שקורה בהם.';
const safetyCard=()=>`<button class="card row" data-act="safety" style="width:100%;margin-top:14px;text-align:start"><span class="tile t-l" style="width:48px;height:48px;border-radius:14px">${ic('shield')}</span><span class="col grow"><span class="b">מתאמנים בטוח</span><span class="small">בפעם הראשונה נפגשים במקום ציבורי, לא בבית.</span></span>${ic('chev')}</button>`;
const stars=n=>`<span class="stars" role="img" aria-label="${n} מתוך 5">${[1,2,3,4,5].map(i=>starSvg.replace('<svg',`<svg class="${i<=n?'':'off'}"`)).join('')}</span>`;
/* reviews come on their own (src/reviews.ts): S.reviews is {biz,list}; list is null when it could not be loaded */
const reviewsOf=b=>S.reviews&&S.reviews.biz==b.id?S.reviews.list:undefined;
const reviewsPart=b=>{const L=reviewsOf(b),mine=L&&L.find(x=>x.mine);return `<h3 class="st">דירוג וביקורות ${b.reviews_count?`<span class="star" style="font-size:17px">${starSvg}${b.rating.toFixed(1)} <span class="small">(${b.reviews_count})</span></span>`:''}</h3>
  ${L===undefined?'<p class="sub">טוענים…</p>':L===null?'<p class="sub">לא הצלחנו לטעון את הביקורות.</p>':L.map(x=>`<div class="card"><div class="row"><span class="col grow"><bdi class="b">${x.author?esc(x.author):'מתאמן/ת'}</bdi><span class="small">${longDate(x.created_at)}</span></span>${stars(x.stars)}</div>${x.withdrawn?'<span class="pill g" style="margin-top:8px">העסק ביטל את ההזמנה</span>':''}${x.body?`<p style="margin:10px 0 0;font-size:15px;white-space:pre-line"><bdi>${esc(x.body)}</bdi></p>`:''}${x.mine?'<button class="small b" style="color:#B3261E;min-height:44px" data-act="unrate">מחיקת הביקורת שלי</button>':'<button class="small" style="min-height:44px;text-decoration:underline" data-act="contact">דיווח על הביקורת</button>'}</div>`).join('')||'<div class="card"><div class="b">עוד אין ביקורות</div><p class="small" style="margin:4px 0 0">התאמנתם כאן? הביקורת שלכם תעזור לבאים אחריכם.</p></div>'}
  <button class="btn ghost" style="margin-top:10px" data-act="rate">${ic('star2')}${mine?'עריכת הביקורת שלי':'לדרג ולכתוב ביקורת'}</button>`};
const certRow=c=>`<button class="it" style="width:100%;text-align:start" data-act="seecert:${c.id}"><span class="certpic">${ic('shield')}</span><span class="col grow"><bdi class="b">${esc(c.name)}</bdi><span class="verified">${ic('shield')}נבדקה על ידי Fitdar</span></span>${ic('chev')}</button>`;
/* one service in the list of a business: the whole row opens its page, and booking is there */
const svcRow=(id,photo,name,lines,l,extra='')=>`<button class="card row" data-act="service:${id}" style="width:100%;text-align:start">${photo?`<img class="tile" src="${esc(photo)}" alt="">`:''}<span class="col grow"><bdi class="b">${name}</bdi>${lines.filter(l=>l.length).map(l=>`<span class="small">${l.map(t=>`<span>${t}</span>`).join(' · ')}</span>`).join('')}${extra}<span class="b" style="color:var(--blue);font-size:14px;margin-top:4px">לכל הפרטים</span></span><span class="col cost"><span class="b">${paid(l.price_agorot)}</span><span class="small">${priceFor(l)}</span></span>${ic('chev')}</button>`;
/* the people who work there: src/partner.ts */
const memberFace=(m,px)=>m.photo?`<img class="av" src="${esc(m.photo)}" alt="" style="width:${px}px;height:${px}px">`:`<span class="av b" style="width:${px}px;height:${px}px;font-size:${Math.round(px*.38)}px">${esc([...tr(m.name)][0])}</span>`;
const memberText=m=>`<span class="col grow" style="overflow-wrap:anywhere;min-width:0;text-align:${rtl()?'right':'left'}"><bdi class="b" style="text-align:inherit">${esc(m.name)}</bdi><bdi class="small">${esc(m.role)}</bdi>${m.about?`<bdi style="font-size:14px;margin-top:4px;white-space:pre-line">${esc(m.about)}</bdi>`:''}</span>`;
const isCoach=m=>m.coach!==false;
/* A coach is on the page only once we checked a certificate of theirs. The certificate itself is there if the business chose to show it. */
const teamCards=(L,certs=[],preview)=>{const T=(L||[]).filter(m=>preview||!isCoach(m)||m.checked);return T.length?`<h3 class="st">הצוות</h3><div class="card list">${T.map(m=>`<div class="it" style="align-items:flex-start">${memberFace(m,64)}<span class="col grow" style="min-width:0">${memberText(m)}${isCoach(m)&&m.checked?`<span class="verified" style="margin-top:6px">${ic('shield')}התעודה נבדקה</span>`:''}${certs.filter(c=>c.member==m.id).map(c=>`<button class="small b" style="color:var(--blue);min-height:44px;text-align:start" data-act="seecert:${c.id}">${ic('doc')} <bdi>${esc(c.name)}</bdi></button>`).join('')}</span></div>`).join('')}</div>`:''};
/* what is special here: the answers of the business, the ones a trainee needs first */
const COVER_NAMES={'ins.client':'ביטוח תאונות למתאמנים','ins.biz':'ביטוח של העסק','pol.health':'הצהרת בריאות','pol.minors':'מתאמנים מתחת לגיל 18','pol.aid':'עזרה ראשונה באימונים'};
const factsPart=b=>{const F=b.facts||{},row=(a,t)=>`<div class="it" style="align-items:flex-start"><span class="col grow"><span class="small">${a}</span><span class="b" style="font-weight:600">${t}</span></span></div>`,has=q=>PF.answered(F[q.id]),
  text=q=>q.options.length?PF.answer(q,F[q.id],S.ui):`<bdi>${esc(F[q.id])}</bdi>`,A=(F.amenities||[]).map(id=>PF.AMENITIES.find(a=>a.id==id)).filter(Boolean),
  cover=PF.COVER.filter(q=>has(q)&&COVER_NAMES[q.id]&&!['no','none'].includes(q.id=='ins.client'||q.id=='pol.minors'?'':F[q.id]));
 return `${setsOf(b).map(x=>{const L=PF.SETS[x].filter(has);return L.length?`<h3 class="st">${x=='common'?'על האימון':say(PF.SET_NAMES[x])}</h3><div class="card list">${L.map(q=>row(say(q.t),text(q))).join('')}</div>`:''}).join('')}
  ${A.length?`<h3 class="st">מה יש במקום</h3><div class="chips wrap">${A.map(a=>`<span class="chip">${ic('check')}${say(a.t)}</span>`).join('')}</div>`:''}
  ${cover.length||b.house_rules?`<h3 class="st">ביטוח וכללים</h3><div class="card list">${cover.map(q=>row(COVER_NAMES[q.id],q.id=='ins.biz'&&F[q.id]=='both'?'צד שלישי ואחריות מקצועית':text(q))).join('')}${b.house_rules?`<div class="it" style="align-items:flex-start"><span class="col grow"><span class="small">חשוב לעסק</span><bdi style="white-space:pre-line">${esc(b.house_rules)}</bdi></span></div>`:''}</div>`:''}`};
/* a real business: only what it told us */
const livePlace=p=>{const b=p.biz,L=b.listings,open=openUntil(b),mine=S.scr=='p-preview',shown=(b.certificates||[]).filter(c=>c.kind=='coach'&&c.shown&&(c.verified_at||mine)),certs=shown.filter(c=>!c.member),pt=b.kind=='pt';return `<div class="screen"><div class="body page">${placeTop(p)}
 <div class="pl"><div class="pl-a">
  <div class="row" style="gap:8px;flex-wrap:wrap">${b.cats.map(k=>`<span class="pill g">${sportOf(k).name}</span>`).join('')}${b.paused?pausedPill:b.open_hours?open!=null?`<span class="pill">פתוח עד ${clock(open)}</span>`:'<span class="pill g">סגור עכשיו</span>':''}</div>
  <div class="row" style="margin-top:8px">${b.logo?bizLogo(b,56):''}<div class="grow"><h2 class="t" style="margin:0">${p.name}</h2></div></div>
  <div class="row" style="gap:10px;margin:4px 0">${rating(p)}${p.n?`<span class="small">${p.n==1?'ביקורת אחת':`${p.n} ביקורות`}</span>`:''}${b.certified?`<span class="verified">${ic('shield')}תעודה מאומתת</span>`:''}</div>
  <p class="sub at">${ic('pin')} <span>${p.area}</span>${kmText(p)&&p.kind!='online'?` · <span>${kmText(p)}</span>`:''}</p>
  ${langNames(p.langs)?`<div class="row" style="gap:8px;margin-top:10px">${ic('globe')}<span><span class="b">מדברים כאן:</span> <bdi>${langNames(p.langs)}</bdi></span></div>`:''}
  ${p.lat!=null&&p.kind!='online'?`<div class="row" style="gap:10px;margin-top:14px"><button class="btn ghost" data-act="route:${p.lat},${p.lng}">${ic('pin')}ניווט</button><button class="btn ghost" data-act="onmap:${p.id}">${ic('map')}במפה</button></div>`:''}
  ${b.paused?pausedNote():''}
  ${b.bio?`<p style="margin:16px 0 0;white-space:pre-line">${esc(b.bio)}</p>`:''}
  </div><div class="pl-b">
  <h3 class="st">אימונים ומחירים</h3>
  ${L.map(l=>svcRow(l.id,l.photo,esc(l.name),[svcLine(l),timesText(l)],l)).join('')||'<div class="card"><span class="small">העסק עוד לא פרסם מחירים.</span></div>'}
  ${factsPart(b)}
  ${teamCards(b.team,shown,mine)}
  ${certs.length?`<h3 class="st">תעודות</h3><div class="card list">${certs.map(certRow).join('')}</div>`:''}
  ${pt?safetyCard():''}
  </div><div class="pl-c">
  ${b.open_hours?`<h3 class="st">שעות פעילות</h3><div class="card list">${b.open_hours.map((h,i)=>`<div class="it"><span class="grow ${new Date().getDay()==i?'b':''}">${DAY_NAMES[i]}</span><span dir="ltr">${h?`${esc(h[0])} – ${esc(h[1])}`:''}</span>${h?'':'<span class="small">סגור</span>'}</div>`).join('')}</div>`:''}
  ${S.scr=='p-preview'&&!b.published?`<h3 class="st">דירוג וביקורות</h3>${emptyCard('עוד אין ביקורות','ביקורות של מתאמנים יופיעו כאן אחרי שהעמוד יעלה.')}`:reviewsPart(b)}
  <div class="warn" style="margin-top:14px">${pt?NO_LIABILITY:'Fitdar מחברת בין מתאמנים לעסקים ואינה צד לאימון. האחריות על האימון היא של המתאמן והעסק.'} <span>מומלץ להתייעץ עם רופא לפני שמתחילים.</span></div></div>
 </div></div>${S.scr=='p-preview'?`<div class="foot row"><span class="col grow"><span class="b">כך רואים אתכם ב-Fitdar</span><span class="small">תצוגה מקדימה</span></span><button class="btn sm" data-act="back:p-listing">חזרה לעריכה</button></div>`:''}</div>${S.sheet}`};
V['t-place']=()=>{const p=placeOf(S.place);if(!p)return `<div class="screen"><div class="body">${back('t-search','')}${S.user&&!allPlaces().length?placesState():allPlaces().some(p=>p.id==S.place)?noMatch():'<div class="card"><div class="b">המקום הזה כבר לא מופיע ב-Fitdar</div></div>'}</div></div>`;if(p.live)return livePlace(p);if(p.kind)return program(p);return `<div class="screen"><div class="body page">
 ${placeTop(p)}
 <div class="pl"><div class="pl-a">
  <div class="row" style="gap:8px">${p.ver?ver:''}<span class="pill g">${p.cat}</span></div>
  <h2 class="t" style="margin-top:8px">${p.name}</h2>
  <p class="sub at">${ic('pin')} ${p.area} · ${p.km} ק״מ ממך</p>
  <div class="row" style="gap:10px;margin:10px 0 0">${rating(p)}<span class="small">${p.n} ביקורות מאומתות</span></div>
  <div class="row" style="gap:8px;margin-top:10px">${ic('globe')}<span><span class="b">מדברים כאן:</span> <bdi>${langNames(p.langs)}</bdi></span></div>
  <div class="chips" style="margin-top:14px"><span class="chip">${ic('store')}במקום שלהם</span><span class="chip">${ic('sun')}בחוץ</span><span class="chip">${ic('users')}עד 8 משתתפים</span></div>
  ${isPaused(p)?pausedNote():''}
  <p style="margin:16px 0 0">סטודיו בוטיק קטן על הכרמל. אימונים בקבוצות קטנות על מכשירי רפורמר, למתחילים ולמתקדמים. מדריכות מוסמכות.</p>
  </div><div class="pl-b">
  <h3 class="st">אימונים ומחירים</h3>
  ${SAMPLE_OFFERS.map((l,i)=>svcRow(l.id,null,l.name,[svcLine(l)],l,i?'':`<span class="pill" style="align-self:flex-start;margin-top:6px">אימון ראשון ${nis(l.price_agorot/125)} במקום ${nis(l.price_agorot/100)}</span>`)).join('')}
  ${p.id=='galim'?factsPart(SAMPLE_BIZ)+teamCards(SAMPLE_BIZ.team):''}
  ${p.tab=='pt'?safetyCard():''}
  </div><div class="pl-c">
  <h3 class="st">מה אומרים מתאמנים</h3>
  <div class="card"><div class="row"><span class="av s b">מש</span><span class="col grow"><span class="b">מיכל ש.</span><span class="verified">${ic('check')}הזמינה דרך Fitdar</span></span><span class="star">${starSvg}5</span></div><p style="margin:10px 0 0;font-size:15px">קבוצות קטנות באמת, מתייחסים לכל אחת. הגעתי פעם ראשונה עם ההנחה ונשארתי.</p></div>
  <div class="card row" style="margin-top:16px"><span class="tile t-p" style="width:44px;height:44px;border-radius:12px">${ic('lock')}</span><span class="col grow"><span class="b">טלפון של העסק</span><span class="small">אפשר להתקשר ברגע ששולחים בקשת הזמנה.</span></span></div>
  <div class="warn" style="margin-top:10px">Fitdar מחברת בין מתאמנים לעסקים ואינה צד לאימון. האחריות על האימון היא של המתאמן והעסק. מומלץ להתייעץ עם רופא לפני שמתחילים.</div></div>
 </div></div>
 <div style="background:#fff;padding:12px 18px 26px;border-top:1px solid var(--line)" class="row"><span class="col grow"><span class="small">אימון ראשון</span><span class="b" style="font-size:20px">${nis(p.price*.8)} <s class="small">${nis(p.price)}</s> <span class="small">לאימון</span></span></span>${isPaused(p)?pausedPill:'<button class="btn" style="width:auto" data-go="t-book">להזמנת אימון</button>'}</div>
</div>${S.sheet}`};

/* What one service consists of, before booking it. S.svc is its id; the partner sees the same page in the preview. */
const SAMPLE_OFFERS=[{id:'1',kind:'session',name:'פילאטיס מכשירים',price_agorot:8000,minutes:50,group_size:8,times:[{day:0,at:'18:00'},{day:2,at:'18:00'}],about:'אימון על מכשירי רפורמר שמחזק את הבטן, הגב והאגן. מתאים גם למי שמגיעים בפעם הראשונה.',includes:['הדרכה אישית בתוך הקבוצה','כל הציוד במקום','מגבת ומים']},{id:'2',kind:'session',name:'שיעור פרטי',price_agorot:22000,minutes:55,group_size:1,times:[],about:'אימון אחד על אחד שנבנה לפי המטרה והקצב שלכם.',includes:['התאמה אישית של התרגילים','כל הציוד במקום']},{id:'3',kind:'pass',name:'כרטיסייה 10 כניסות',price_agorot:69000,sessions:10,months:4,times:[],about:'עשר כניסות לכל האימונים הקבוצתיים, בימים ובשעות שנוחים לכם.',includes:['כל האימונים הקבוצתיים','כל הציוד במקום']}];
const BUY={session:'להזמנת אימון',pass:'לקניית הכרטיסייה',membership:'להצטרפות למנוי',course:'להרשמה לקורס',online:'להתחיל ליווי'};
const monthsText=n=>n==1?'חודש אחד':`${n} חודשים`;
const svcFacts=(l,p)=>[
 l.sessions&&['cal',l.kind=='pass'?'כמה כניסות':'כמה מפגשים',l.kind=='pass'?`${l.sessions} ביקורים`:`${l.sessions} מפגשים`],
 l.minutes&&['clock','כמה זמן נמשך',`${l.minutes} דקות`],
 l.months&&['cal',l.kind=='pass'?'תוקף':'משך הקורס',monthsText(l.months)],
 l.group_size&&['users','כמה אנשים',l.group_size==1?'אחד על אחד':`עד ${l.group_size} משתתפים`],
 ['pin','איך זה קורה',l.kind=='online'?'אונליין':MODES[l.mode||'place']],
 p.live&&oneOnOne(p,l)&&introOf(p.biz)!=null&&['call','שיחת היכרות לפני האימון הראשון',introPaid(introOf(p.biz))],
 oneOnOne(p,l)?l.kind=='session'&&['cal','מתי','קובעים יחד עם המאמן']:(l.times||[]).length&&['cal','מתי, כל שבוע',timesText(l).map(t=>`<span>${t}</span>`).join(' · ')],
 l.platform&&['phone','דרך אפליקציה',`<bdi>${esc(l.platform)}</bdi>`],
 l.kind!='online'&&l.mode!='online'&&p.area&&['map','איפה',`<bdi>${p.area}</bdi>`]].filter(Boolean);
const svcCancel=l=>({online:[['wallet','מתחדש כל חודש','באותו תאריך ובאותו כרטיס'],['clock','מבטלים בכל רגע','החודש ששולם נשאר שלכם, ואין חיוב נוסף']],course:[['cal','ביטול הקורס','לפי תנאי הביטול וחוק הגנת הצרכן']],pass:[['cal','ביטול הכרטיסייה','לפי תנאי הביטול וחוק הגנת הצרכן']],membership:[['cal','ביטול המנוי','לפי תנאי הביטול וחוק הגנת הצרכן']]}[l.kind]||[['clock','ביטול חינם','עד 8 שעות לפני האימון'],['cal','ביטול מאוחר','פחות מ-8 שעות: 50% מהמחיר'],['user','לא הגעתם','100% מהמחיר, בלי קוד בכניסה'],['wallet','העסק ביטל','החזר מלא, ואפשר לכתוב עליו ביקורת']]);
const infoList=L=>`<div class="card list">${L.map(([i,a,b])=>`<div class="it">${ic(i)}<span class="col grow"><span class="b">${a}</span><span class="small">${b}</span></span></div>`).join('')}</div>`;
const servicePage=(p,l,preview)=>{if(!p||!l)return `<div class="screen"><div class="body">${back('t-place','')}<div class="card"><div class="b">השירות הזה כבר לא מוצע</div></div></div></div>`;
 const pt=p.live&&p.biz.kind=='pt',inc=l.includes||[];return `<div class="screen"><div class="body page">${placeTop(p.live?{...p,item:l}:p)}
 <div class="pl"><div class="pl-a">
  <span class="pill g">${KINDS[l.kind]}</span>
  <h2 class="t" style="margin:8px 0 0"><bdi>${esc(l.name)}</bdi></h2>
  <p class="sub" style="margin:0"><bdi>${p.name}</bdi></p>
  ${l.about?`<p style="margin:16px 0 0;white-space:pre-line"><bdi>${esc(l.about)}</bdi></p>`:preview?'<div class="warn" style="margin-top:14px">עוד לא כתבתם מה מחכה בשירות הזה. אפשר להוסיף תיאור בעריכת השירות.</div>':''}
  ${inc.length?`<h3 class="st">מה כלול</h3><div class="card list">${inc.map(t=>`<div class="it">${ic('check')}<bdi class="grow">${esc(t)}</bdi></div>`).join('')}</div>`:''}
  </div><div class="pl-b">
  <h3 class="st">הפרטים</h3>${infoList(svcFacts(l,p))}
  ${l.trial_agorot?`<div class="card row" style="margin-top:10px;background:var(--lime)"><span class="col grow"><span class="b">רוצים לנסות קודם?</span><span style="font-size:14px">מפגש ניסיון אחד, בלי להתחייב לקורס</span></span><span class="b">${paid(l.trial_agorot)}</span></div>`:''}
  <h3 class="st">תנאי הביטול</h3>${infoList(svcCancel(l))}
  <button class="small b" style="color:var(--blue);min-height:44px" data-act="terms">כל תנאי הביטול וההחזרים</button>
  ${pt?safetyCard():''}
  <div class="warn" style="margin-top:14px">${pt?NO_LIABILITY:'Fitdar מחברת בין מתאמנים לעסקים ואינה צד לאימון. האחריות על האימון היא של המתאמן והעסק.'} <span>מומלץ להתייעץ עם רופא לפני שמתחילים.</span></div></div>
 </div></div>
 <div class="foot row"><span class="col grow"><span class="b" style="font-size:20px">${paid(l.price_agorot)}</span><span class="small">${priceFor(l)}</span></span>${isPaused(p)?pausedPill:`<button class="btn" style="width:auto" ${p.live?`data-act="${pt?'bookpt':'ask'}"`:'data-go="t-book"'}>${p.live&&oneOnOne(p,l)?'לשליחת בקשה':BUY[l.kind]}</button>`}</div></div>${S.sheet}`};
V['t-service']=()=>{const p=placeOf(S.place)||(S.user?null:PLACES[0]);return servicePage(p,p&&(p.live?p.biz.listings:SAMPLE_OFFERS).find(l=>l.id==S.svc)||(!S.user&&SAMPLE_OFFERS[0]))};
V['p-service']=()=>{const L=S.services||[];return servicePage(placeRowOf({...myBiz(),listings:L}),L.find(l=>l.id==S.svc)||(!S.user&&L[0]),true)};

/* a course (sold whole, in person, maybe with a paid trial) or an online program (monthly, from anywhere, no door code) */
const facts=l=>`<div class="card list">${l.map(([i,a,b])=>`<div class="it"><span class="tile t-p" style="width:44px;height:44px;border-radius:12px">${ic(i)}</span><span class="col grow"><span class="b">${a}</span><span class="small">${b}</span></span></div>`).join('')}</div>`;
const program=p=>`<div class="screen"><div class="body page">
 ${placeTop(p)}
 <div class="pl"><div class="pl-a">
  <div class="row" style="gap:8px">${p.ver?ver:''}<span class="pill g">${KINDS[p.kind]}</span></div>
  <h2 class="t" style="margin-top:8px">${p.cat}</h2><p class="sub" style="margin:0"><span>${p.name}</span> · <span>${where(p)}</span></p>
  <div class="row" style="gap:10px;margin:10px 0 0">${rating(p)}<span class="small">${p.n} ביקורות מאומתות</span></div>
  <div class="row" style="gap:8px;margin-top:10px">${ic('globe')}<span><span class="b">מדברים כאן:</span> <bdi>${langNames(p.langs)}</bdi></span></div>
  <p style="margin:16px 0">${p.about}</p></div><div class="pl-b">${facts(p.facts)}
  ${p.trial?`<div class="card row" style="margin-top:10px;background:var(--lime)"><span class="col grow"><span class="b">רוצים לנסות קודם?</span><span style="font-size:14px">מפגש ניסיון אחד, בלי להתחייב לקורס</span></span><button class="btn sm" style="background:var(--ink)" data-act="plan:trial">ניסיון ב-${nis(p.trial)}</button></div>`:''}
  <div class="warn" style="margin-top:10px">Fitdar מחברת בין מתאמנים לעסקים ואינה צד לאימון. האחריות על האימון היא של המתאמן והעסק. מומלץ להתייעץ עם רופא לפני שמתחילים.</div></div>
 </div></div>
 <div style="background:#fff;padding:12px 18px 26px;border-top:1px solid var(--line)" class="row"><span class="col grow"><span class="b" style="font-size:20px">${nis(p.price)}</span><span class="small">${per(p)}</span></span><button class="btn" style="width:auto" data-act="plan:full">${p.kind=='online'?'להתחיל ליווי':'להרשמה לקורס'}</button></div>
</div>${S.sheet}`;
const joinPlace=()=>{const p=PLACES.find(x=>x.id==S.place);return p&&p.kind?p:PLACES.find(x=>x.kind)};
V['t-join']=()=>{const p=joinPlace(),online=p.kind=='online',trial=S.plan=='trial'&&!!p.trial,sum=trial?p.trial:p.price;return `<div class="screen"><div class="body">${back('t-place',online?'התחלת ליווי':trial?'מפגש ניסיון':'הרשמה לקורס')}
 <div class="card row">${thumb(p,52)}<span class="col grow"><span class="b">${p.cat}</span><span class="small"><span>${p.name}</span> · <span>${where(p)}</span></span></span></div>
 ${p.groups?`<h3 class="st">באיזו קבוצה?</h3>${p.groups.map(([t,l,d],i)=>`<button class="card row" data-act="group:${i}" aria-pressed="${S.group==i}" style="width:100%;text-align:start;${S.group==i?'box-shadow:inset 0 0 0 2px var(--blue)':''}"><span class="col grow"><span class="b">${t}</span><span class="small">מתחילים ב-${d}</span></span><span class="pill ${S.group==i?'bl':'g'}">${l}</span></button>`).join('')}`:''}
 <h3 class="st">סיכום</h3>
 <div class="card sum"><div class="it"><span>${online?'ליווי חודשי':trial?'מפגש ניסיון':`קורס מלא, ${p.meets} מפגשים`}</span><span>${nis(sum)}</span></div><div class="it tot"><span>${online?'לתשלום כל חודש':'לתשלום'}</span><span>${nis(sum)}</span></div></div>
 <div class="card row" style="margin-top:10px"><span class="tile t-p" style="width:44px;height:44px;border-radius:12px">${ic('card')}</span><span class="col grow"><span class="b">כרטיס שמור •••• 4821</span><span class="small">תשלום מאובטח ב-Grow</span></span><button class="small b" style="color:var(--blue);min-height:44px" data-go="t-pay">שינוי</button></div>
 <h3 class="st">ביטול</h3>
 <div class="card list">${(online?[['wallet','מתחדש כל חודש','באותו תאריך ובאותו כרטיס'],['clock','מבטלים בכל רגע','החודש ששולם נשאר שלכם, ואין חיוב נוסף']]:trial?[['clock','ביטול חינם','עד 8 שעות לפני האימון'],['cal','ביטול מאוחר','פחות מ-8 שעות: 50% מהמחיר']]:[['cal','ביטול הקורס','לפי תנאי הביטול וחוק הגנת הצרכן'],['msg','לא מגיעים למפגש?','מעדכנים את המאמן בצ׳אט']]).map(([i,a,b])=>`<div class="it">${ic(i)}<span class="col grow"><span class="b">${a}</span><span class="small">${b}</span></span></div>`).join('')}</div>
 ${agree('join',`<span>קראתי ואני מאשר/ת:</span> ${legal('terms','תנאי השימוש')}`)}
 <button class="btn lime" data-act="joinok">${online?'התחלת ליווי':'הרשמה'} · ${nis(sum)}</button>
</div></div>`};
V['t-joined']=()=>{const p=joinPlace(),online=p.kind=='online',g=p.groups&&p.groups[S.group];return `<div class="screen"><div class="body">${back('t-home',KINDS[p.kind])}
 <div style="text-align:center"><span class="tile t-l" style="width:64px;height:64px;border-radius:50%;margin:0 auto">${ic('check')}</span><h2 class="t" style="margin-top:12px">נרשמתם</h2><p class="sub"><span>${p.cat}</span> · <span>${p.name}</span></p></div>
 ${facts(online?[['msg','המאמנת תכתוב לכם בצ׳אט','ותשלח הזמנה ל-TrainingPeaks'],['wallet','החיוב הבא בעוד חודש','אפשר לבטל עד אז בלי עלות'],['phone','בלי קוד כניסה','מתאמנים מכל מקום']]:[['cal',g[0],`מתחילים ב-${g[2]}`],['qr','קוד כניסה לכל מפגש','יופיע במסך הבית ביום המפגש'],['msg','שאלות למאמן','צ׳אט בתוך האפליקציה']])}
 <button class="btn" style="margin-top:14px" data-go="t-home">לדף הבית</button>
 ${online?`<button class="btn ghost" style="margin-top:8px" data-act="leave">ביטול הליווי</button>`:''}
</div>${tTabs('t-home')}</div>`};

/* the week ahead, starting today */
const DAYS=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i);return d});
const longDay=d=>d.toLocaleDateString(LOCALE[S.ui],{weekday:'long',day:'numeric',month:'long'});
const SLOTS=[['07:00','3 מקומות'],['08:15','מלא'],['09:30','5 מקומות'],['12:00','2 מקומות'],['18:00','4 מקומות'],['19:15','מקום אחרון']];
V['t-book']=()=>{const base=80,first=16,tot=base-first,have=4000;return `<div class="screen"><div class="body">${back('t-place','הזמנת אימון')}
 <div class="card row">${thumb(PLACES[0],52)}<span class="col grow"><span class="b">פילאטיס מכשירים</span><span class="small">סטודיו גלים · 50 דק׳</span></span></div>
 <h3 class="st">מתי? <span class="small">${DAYS[S.day].toLocaleDateString(LOCALE[S.ui],{month:'long',year:'numeric'})}</span></h3>
 <div class="days">${DAYS.map((d,i)=>`<button class="day ${S.day==i?'on':''}" data-act="day:${i}"><small>${dayTag(d.getDay())}</small>${d.getDate()}</button>`).join('')}</div>
 <h3 class="st">שעה</h3>
 <div class="slots">${SLOTS.map(([t,l],i)=>`<button class="slot ${S.slot==i?'on':''} ${l=='מלא'?'full':''}" ${l=='מלא'?'disabled':`data-act="slot:${i}"`}>${t}<small>${l}</small></button>`).join('')}</div>
 <h3 class="st">סיכום</h3>
 <div class="card sum"><div class="it"><span>אימון</span><span>${nis(base)}</span></div><div class="it" style="color:var(--blue);font-weight:700"><span>אימון ראשון דרך Fitdar, 20%</span><span>−${nis(first)}</span></div>
 <div class="it tot"><span>לתשלום</span><span>${nis(tot)}</span></div></div>
 ${payPick(tot*100,'כרטיס שמור •••• 4821',have)}
 <h3 class="st">ביטול ואי-הגעה</h3>
 <div class="card list">${[['clock','ביטול חינם','עד 8 שעות לפני האימון'],['cal','ביטול מאוחר','פחות מ-8 שעות: 50% מהמחיר'],['user','לא הגעתם','100% מהמחיר, בלי קוד בכניסה']].map(([i,a,b])=>`<div class="it">${ic(i)}<span class="col grow"><span class="b">${a}</span><span class="small">${b}</span></span></div>`).join('')}</div>
 <label class="row small" style="gap:10px;margin:12px 0 0;color:var(--ink)"><input type="checkbox" checked style="width:22px;height:22px;accent-color:#2B5CFF"><span>קראתי ואני מסכים/ה ל<button class="b" style="color:var(--blue);text-decoration:underline" data-act="terms">תנאי הביטול וההחזרים</button></span></label>
 <p class="small" style="margin:12px 0">תקבלו ${paid(Math.round(tot*CREDIT))} קרדיט ו-50 XP אחרי הכניסה. התשלום מאובטח על ידי Grow, נשמר ומועבר לסטודיו רק אחרי שהקוד נסרק.</p>
 <button class="btn lime" data-act="booksample:${tot}">שליחת בקשה · ${nis(tot)}</button>
</div></div>`};

V['t-activity']=()=>{const w=Array.from({length:7},()=>[0,0]),n=streak(),x0=totalXp(),rc=S.w.recovery,today=new Date(),sunday=new Date(today.getFullYear(),today.getMonth(),today.getDate()-today.getDay()).getTime();
 S.w.workouts.forEach(x=>{if(x.start>=sunday)w[new Date(x.start).getDay()][1]+=x.minutes});
 const mx=Math.max(100,...w.map(([a,b])=>a+b)),sum=w.reduce((n,[a,b])=>n+a+b,0);
 const rest=[rc.recoveryScore!=null?`התאוששות ${rc.recoveryScore}%`:'',rc.sleepMinutes?`${Math.floor(rc.sleepMinutes/60)}:${String(rc.sleepMinutes%60).padStart(2,'0')} שעות שינה`:'',rc.restingHeartRate?`דופק במנוחה ${rc.restingHeartRate}`:''].filter(Boolean);return `<div class="screen"><div class="body">
 <div class="top"><h2 class="t" style="margin:0">הפעילות שלי</h2><button class="ib" data-go="t-devices" aria-label="שעון ואפליקציות">${ic('watch')}</button></div>
 <div class="duo"><div>
 <div class="lvl"><span class="tile t-l" style="width:72px;height:72px;border-radius:50%">${ic('fire')}</span><span class="col grow"><span class="b" style="font-size:19px">${x0} XP</span><span class="small">10 XP על כל 10 דקות אימון, ב-4 השבועות האחרונים</span><span class="row" style="gap:6px;margin-top:6px"><span class="pill">${n==1?'רצף של שבוע אחד':`רצף של ${n} שבועות`}</span></span></span></div>
 <h3 class="st">השבוע <span class="small">${sum} דקות</span></h3>
 <div class="card"><div class="week">${w.map(([a,b],i)=>`<span class="${i==today.getDay()?'b':''}">${DAY_NAMES[i]}</span><i><b style="width:${a/mx*100}%"></b><b class="l" style="width:${b/mx*100}%"></b></i><span class="small">${a+b?`${a+b} דק׳`:''}</span>`).join('')}</div>
 <div class="row" style="gap:14px;margin-top:10px"><span class="small row" style="gap:6px"><i style="width:10px;height:10px;border-radius:3px;background:var(--blue);display:block"></i>אימונים דרך Fitdar</span><span class="small row" style="gap:6px"><i style="width:10px;height:10px;border-radius:3px;background:var(--lime);display:block"></i>מהשעון</span></div></div>
 ${rest.length?`<div class="card row" style="margin-top:10px"><span class="tile t-p" style="width:48px;height:48px;border-radius:14px">${ic(rc.sleepMinutes?'moon':'heart')}</span><span class="col grow"><span class="b">${rest[0]}</span>${rest.length>1?`<span class="small">${rest.slice(1).join(' · ')}</span>`:''}</span></div>`:''}
 </div><div>
 <h3 class="st">אחרונים</h3>
 <div class="card list">
  ${S.w.workouts.slice(0,8).map(x=>`<div class="it">${watchRow(x)}</div>`).join('')}
  ${S.w.workouts.length?'':`<div class="it"><span class="col grow"><span class="b">עוד אין אימונים</span><span class="small">חברו שעון, או הזמינו את האימון הראשון.</span></span><button class="btn sm" data-go="t-devices">חיבור שעון</button></div>`}
 </div>
 <h3 class="st">תגים <button class="small b" style="color:var(--blue);min-height:44px" data-go="t-badges">לכל התגים</button></h3>
 <div class="badges">${BADGES.slice(0,4).map(badgeTile).join('')}</div>
 </div></div>
</div>${tTabs('t-activity')}</div>${S.sheet}`};

V['t-badges']=()=>{const n=BADGES.filter(gotBadge).length;return `<div class="screen"><div class="body">${back('t-activity','לוח התגים')}
 <div class="card" style="margin-bottom:22px"><div class="b" style="font-size:19px">הושגו ${n} מתוך ${BADGES.length}</div><p class="small" style="margin:2px 0 12px">כל אימון מקרב לתג הבא. לחיצה על תג מראה איך משיגים אותו.</p><div class="meter"><b style="width:${n/BADGES.length*100}%"></b></div></div>
 <div class="badges board">${BADGES.map(badgeTile).join('')}</div>
</div>${tTabs('t-activity')}</div>${S.sheet}`};

/* Credits or the card, never both: credits pay only for something they cover completely. Our server has the same rule: request_with_credits in migration 017. */
const payCredits=(price,have=balance())=>S.payBy=='credits'&&have>=price;
const payPick=(price,card,have=balance())=>{const ok=have>=price,on=payCredits(price,have),row=(k,i,t,sub,x)=>`<button class="card row" data-act="payby:${k}" aria-pressed="${!!x}" ${k=='credits'&&!ok?'disabled':''} style="width:100%;text-align:start;margin-top:8px;${x?'box-shadow:inset 0 0 0 2px var(--blue)':''}"><span class="tile ${k=='credits'?'t-l':'t-p'}" style="width:44px;height:44px;border-radius:12px">${ic(i)}</span><span class="col grow"><span class="b">${t}</span><span class="small">${sub}</span></span>${x?`<span style="color:var(--blue)">${ic('check')}</span>`:''}</button>`;
 return `<h3 class="st">איך משלמים?</h3>${row('card','card',card,'תשלום מאובטח ב-Grow',!on)}${row('credits','coin',`<span>קרדיט</span> · <span>${paid(have)}</span>`,ok?'הקרדיט מכסה את כל המחיר':`<span>חסרים ${paid(price-have)}.</span> <span>אפשר לשלם בקרדיט רק כשהוא מכסה את כל המחיר.</span>`,on)}`};
const balance=()=>(S.credits||[]).reduce((n,c)=>n+c.amount_agorot,0);
const CREDIT_WHY={purchase:'3% מרכישה',refund:'קרדיט שחזר',used:'שימוש בקרדיט',friend:'חבר מביא חבר',gift:'מתנה מ-Fitdar'};
V['t-wallet']=()=>`<div class="screen"><div class="body">
 <div class="top"><h2 class="t" style="margin:0">ארנק והטבות</h2><span></span></div>
 <div class="duo"><div>
 <div class="wallet"><span style="font-size:14px;color:#DCE4FF">הקרדיט שלי</span><div class="big" style="margin-top:4px">${paid(balance())}</div><p style="margin:8px 0 0;font-size:14px;color:#DCE4FF">${CREDIT}% מכל רכישה חוזרים אליכם כקרדיט, ומשתמשים בו בכל מקום ב-Fitdar.</p></div>
 <button class="card row" data-go="t-pay" style="width:100%;margin-top:10px;text-align:start"><span class="tile t-p" style="width:48px;height:48px;border-radius:14px">${ic('card')}</span><span class="col grow"><span class="b">תשלומים וחשבוניות</span><span class="small">כרטיסים שמורים והורדת חשבוניות</span></span>${ic('chev')}</button>
 </div><div>
 <h3 class="st">חבר מביא חבר</h3>
 <div class="card" style="background:var(--lime)"><div class="row"><span class="tile t-k" style="width:48px;height:48px;border-radius:14px">${ic('gift')}</span><span class="col grow"><span class="b" style="font-size:17px">₪20 קרדיט לכל אחד מכם</span><span style="font-size:14px">נכנסים לארנק אחרי האימון הראשון שלהם דרך Fitdar</span></span></div>
 <div class="row" style="margin-top:12px;gap:8px"><span class="card grow" style="padding:12px;text-align:center;font-weight:900;letter-spacing:2px" dir="ltr">${S.user?esc(S.user.friendCode):"••••••"}</span><button class="btn sm" style="background:var(--ink)" data-act="invite">${ic('share')}שיתוף</button></div></div>
 <h3 class="st">תנועות</h3>
 ${(S.credits||[]).length?`<div class="card list">${S.credits.map(c=>`<div class="it"><span class="col grow"><span class="b">${CREDIT_WHY[c.reason]}</span><span class="small">${longDate(c.created_at)}</span></span><span class="b" dir="ltr">${c.amount_agorot<0?'−':'+'}${paid(Math.abs(c.amount_agorot))}</span></div>`).join('')}</div>`:'<div class="card"><div class="b">עוד אין תנועות</div><p class="small" style="margin:4px 0 0">הקרדיט יופיע כאן אחרי האימון הראשון שתזמינו.</p></div>'}
 </div></div>
</div>${tTabs('t-wallet')}</div>`;

/* cards and invoices: S.pay comes from src/payments.ts; without an account this sample shows how it looks */
const SAMPLE_PAY={cards:[{id:'a',brand:'Visa',last4:'4821',exp_month:8,exp_year:2028,is_default:true},{id:'b',brand:'Mastercard',last4:'1173',exp_month:3,exp_year:2027,is_default:false}],
 invoices:[['1042','2026-12-20','בוקס האוס','קרוספיט',6500],['1037','2026-12-12','סטודיו גלים','כרטיסייה 10 כניסות',69000],['1021','2026-11-28','סטודיו גלים','פילאטיס מכשירים',8000]].map(([number,issued_at,seller,description,amount_agorot])=>({id:number,number:`FD-${number}`,issued_at,seller,description,amount_agorot,card_last4:'4821',status:'paid',buyer_name:'נועה לוי',pdf_url:null}))};
const paid=n=>{n=Math.round(n);return '₪'+(n/100).toLocaleString('en-US',{minimumFractionDigits:n%100?2:0})};
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const monthName=m=>new Date(+m.slice(0,4),m.slice(5,7)-1,1).toLocaleDateString(LOCALE[S.ui],{month:'long',year:'numeric'});
const longDate=t=>new Date(t).toLocaleDateString(LOCALE[S.ui],{day:'numeric',month:'long',year:'numeric'});
const cardRow=c=>`<button class="it" style="width:100%;text-align:start" data-act="card:${c.id}">${ic('card')}<span class="col grow"><span class="b"><bdi>${esc(c.brand)} •••• ${esc(c.last4)}</bdi></span><span class="small">בתוקף עד ${String(c.exp_month).padStart(2,'0')}/${c.exp_year}</span></span>${c.is_default?'<span class="pill bl">ראשי</span>':''}${ic('chev')}</button>`;
const invRow=i=>`<button class="it" style="width:100%;text-align:start" data-act="inv:${i.id}">${ic('list')}<span class="col grow"><span class="b">${esc(i.description)}</span><span class="small"><span>${esc(i.seller)}</span> · <span>${longDate(i.issued_at)}</span></span></span><span class="b">${paid(i.amount_agorot)}</span>${ic('chev')}</button>`;
V['t-pay']=()=>{const P=S.pay;return `<div class="screen"><div class="body">${back('t-profile','תשלומים וחשבוניות')}
 ${S.user?'':'<p class="note" style="margin:0 0 12px">כך זה נראה אחרי הרשמה. הכרטיסים והחשבוניות כאן הם דוגמה.</p>'}
 ${P===undefined?'<p class="sub">טוענים…</p>':P===null?`<div class="card"><div class="b">לא הצלחנו לטעון את התשלומים</div><button class="btn sm" style="margin-top:12px" data-act="payload">לנסות שוב</button></div>`:`
 <h3 class="st" style="margin-top:0">אמצעי תשלום</h3>
 <div class="card ${P.cards.length?'list':''}">${P.cards.map(cardRow).join('')||'<div class="b">עוד אין כרטיס שמור</div><p class="small" style="margin:4px 0 0">שומרים פעם אחת, ומזמינים בלחיצה.</p>'}</div>
 <button class="btn ghost" style="margin-top:10px" data-act="addcard">${ic('plus')}הוספת כרטיס</button>
 <p class="note" style="margin-top:10px">${ic('lock')} מספר הכרטיס המלא נשמר מוצפן רק אצל חברת הסליקה Grow. ב-Fitdar רואים רק את 4 הספרות האחרונות.</p>
 <h3 class="st">חשבוניות</h3>
 <div class="card ${P.invoices.length?'list':''}">${P.invoices.map(invRow).join('')||'<div class="b">עוד אין חשבוניות</div><p class="small" style="margin:4px 0 0">אחרי כל תשלום תופיע כאן חשבונית להורדה.</p>'}</div>`}
</div>${tTabs('t-profile')}</div>${S.sheet}`};
const sheet=(title,body)=>`<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="${title}" style="max-height:88%;overflow-y:auto"><div class="grab"></div><div class="b" style="font-size:20px;margin-bottom:6px">${title}</div>${body}</div></div>`;
const cardSheet=c=>sheet(`כרטיס •••• ${esc(c.last4)}`,`<p class="small" style="margin:0 0 14px"><bdi>${esc(c.brand)}</bdi> · <span>בתוקף עד ${String(c.exp_month).padStart(2,'0')}/${c.exp_year}</span></p>
 ${c.is_default?'<p class="note" style="margin:0 0 12px">זה הכרטיס הראשי שלכם.</p>':`<button class="btn" data-act="cardmain:${c.id}">הגדרה ככרטיס ראשי</button>`}
 <button class="btn ghost" style="background:var(--paper);margin-top:8px;color:#B3261E" data-act="cardoff:${c.id}">הסרת הכרטיס</button>`);
const addCardSheet=()=>sheet('הוספת כרטיס',`<p style="margin:0 0 10px">שמירת כרטיסים תיפתח יחד עם התשלומים באפליקציה.</p><div class="list" style="margin-bottom:12px">${[['lock','את מספר הכרטיס מזינים בדף המאובטח של Grow'],['shield','ב-Fitdar נשמרים רק סוג הכרטיס, 4 ספרות ותוקף'],['check','אפשר להסיר כרטיס בכל רגע']].map(([i,a])=>`<div class="it">${ic(i)}<span class="grow">${a}</span></div>`).join('')}</div><button class="btn" data-act="close">הבנתי</button>`);
/* Grow issues the invoice; its link (pdf_url) arrives shortly after the payment */
const invLines=i=>[['מספר',esc(i.number)],['תאריך',longDate(i.issued_at)],['העסק',esc(i.seller)],['שירות',esc(i.description)],['על שם',esc(i.buyer_name)],['שולם בכרטיס',i.card_last4?`•••• ${esc(i.card_last4)}`:''],['סטטוס',i.status=='refunded'?'הוחזר':'שולם']].filter(l=>l[1]);
const invSheet=i=>sheet('חשבונית',`<div class="list">${invLines(i).map(([a,b])=>`<div class="it"><span class="small" style="width:100px">${a}</span><span class="b grow">${b}</span></div>`).join('')}</div>
 <div class="row" style="justify-content:space-between;margin:12px 0 14px"><span class="b">סה״כ</span><span class="big">${paid(i.amount_agorot)}</span></div>
 ${S.user&&!i.pdf_url?'<p class="note" style="margin:0">החשבונית בהכנה ותופיע כאן בקרוב.</p>':`<button class="btn" data-act="invpdf:${i.id}" ${S.busy?'disabled':''}>${S.busy=='pdf'?'מכינים…':'הורדת PDF'}</button>`}`);

const goalNames=()=>S.goals.map(g=>GOALS[g]).filter(Boolean);
const sportNames=()=>S.sports.map(k=>SPORTS[k]&&SPORTS[k].name).filter(Boolean);
const spans=l=>l.map(x=>`<span>${x}</span>`).join(' · ');
V['t-profile']=()=>{const n=onCount(),u=S.user,rows=[['watch','שעון ואפליקציות',`${n} מחוברים`,'t-devices'],['card','תשלומים וחשבוניות','','t-pay'],['heart','מקומות שמורים',String(savedPlaces().length),'t-saved'],['cal','ההזמנות שלי','','t-bookings'],['pulse','הספורט שלי',spans(sportNames().slice(0,2)),'','sports'],['trophy','המטרות שלי',spans(goalNames().slice(0,2)),'','goals'],['pin','מיקום ומרחק',`עד ${S.km} ק״מ`,'','area'],['bell','התראות',S.news.on?'פועלות':'','','notif'],['globe','השפות שלי',`<bdi>${langNames(S.langs)}</bdi>`,'','langs'],['globe','שפת האפליקציה',langNames([S.ui]),'','uis'],['lock','פרטיות ונתונים','','','legal:privacy'],['list','תנאי השימוש','','','legal:terms'],['msg','יצירת קשר עם Fitdar','','','contact']];
 return `<div class="screen"><div class="body">
 <div class="duo"><div>
 <div class="row" style="margin:6px 0 18px">${u?`<label class="facebtn">${S.busy=='photo'?'<span class="av" style="width:72px;height:72px;font-size:13px">רגע…</span>':myFace(72)}<i>${ic('cam')}</i><input type="file" accept="image/*" data-photo="now" aria-label="החלפת תמונה"></label>`:myFace(72)}<button class="col grow" data-go="${u?'t-details':'t-auth'}" style="text-align:start"><span class="b" style="font-size:22px">${myName()}</span><span class="small">${u?spans([townName(S.city),...sportNames().slice(0,3)].filter(Boolean)):'נרשמים כדי לשמור פרופיל'}</span></button><button class="ib" data-go="${u?'t-details':'t-auth'}" aria-label="עריכה">${ic('edit')}</button></div>
 ${S.bio?`<p style="margin:-6px 0 16px;white-space:pre-line">${esc(S.bio)}</p>`:''}
 <div class="kpis" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[[S.w.workouts.length,'אימונים'],[0,'מקומות'],[totalXp(),'XP']].map(([a,b])=>`<div class="kpi" style="text-align:center"><div class="v" style="margin:0">${a.toLocaleString('en-US')}</div><span class="small">${b}</span></div>`).join('')}</div>
 </div><div>
 <div class="card list" style="margin-top:14px">${rows.map(([i,a,b,g,act])=>`<button class="it" style="width:100%;text-align:start;min-height:52px" ${g?`data-go="${g}"`:`data-act="${act}"`}>${ic(i)}<span class="grow b">${a}</span><span class="small">${b}</span>${ic('chev')}</button>`).join('')}</div>
 ${u?`<button class="btn ghost" style="margin-top:14px" data-act="logout">${ic('out')}יציאה</button>
 <button class="small b" style="display:block;margin:14px auto 0;color:#B3261E;min-height:44px" data-act="del:t">מחיקת החשבון</button>`:`<button class="btn" style="margin-top:14px" data-go="t-auth">הרשמה או כניסה</button>`}
 </div></div>
</div>${tTabs('t-profile')}</div>${S.sheet}`};
const savedPlaces=()=>S.saved.map(placeOf).filter(p=>p&&suits(p));
V['t-saved']=()=>`<div class="screen"><div class="body">${back('t-profile','מקומות שמורים')}
 ${savedPlaces().map(placeRow).join('')||`<div class="card"><div class="b">עוד לא שמרתם מקומות</div><p class="small" style="margin:4px 0 12px">לחצו על הלב בעמוד של מקום, והוא יחכה לכם כאן.</p><button class="btn sm" data-go="t-search">לחיפוש</button></div>`}
</div>${tTabs('t-profile')}</div>`;

/* ---------- bookings (src/bookings.ts): the business approves every one, within 20 minutes and never later than 30, or 24 hours when it is one-on-one ----------
   S.book holds one list per side: 't' what I booked, 'p' what was booked with me, 's' our staff for businesses without an owner.
   A list is undefined while loading and null when it could not be loaded. S.bk is the booking on screen. */
const ZONE='Asia/Jerusalem',MIN=6e4,DAY_MS=864e5;
/* Lessons happen in Israel, also when the phone is somewhere else. A "wall" is what the clock there shows, kept as if it were UTC. */
const wallOf=t=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:ZONE,year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(t).map(x=>[x.type,+x.value]));return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)};
const timeOf=wall=>{const t=wall-(wallOf(wall)-wall);return t-(wallOf(t)-wall)};
const today=()=>Math.floor(wallOf(Date.now())/DAY_MS)*DAY_MS;
const wallDay=(wall,o={weekday:'long',day:'numeric',month:'long'})=>new Date(wall).toLocaleDateString(LOCALE[S.ui],{timeZone:'UTC',...o});
const wallClock=wall=>new Date(wall).toISOString().slice(11,16);
/* a booking with one time of its own: a session, or an intro call */
const once=b=>b.kind=='session'||b.kind=='intro';
const whenText=b=>{if(!b.starts_at)return `<span>${b.personal&&once(b)?'המועד עוד לא נקבע':KINDS[b.kind]}</span>`;const w=wallOf(Date.parse(b.starts_at));return `<span>${wallDay(w)}</span> · <span>${wallClock(w)}</span>`};
/* our server closes late requests once a minute; here they close on time */
const stateOf=b=>b.status=='pending'&&Date.parse(b.expires_at)<=Date.now()?'expired':b.status;
const minsLeft=b=>Math.max(1,Math.ceil((Date.parse(b.expires_at)-Date.now())/MIN));
const leftText=b=>minsLeft(b)>90?`נשארו ${Math.round(minsLeft(b)/60)} שעות`:minsLeft(b)==1?'נשארה דקה אחרונה':`נשארו ${minsLeft(b)} דקות`;
const isNext=b=>stateOf(b)=='approved'&&(!b.starts_at||Date.parse(b.starts_at)+(b.minutes||60)*MIN>Date.now());
const byStart=(a,b)=>Date.parse(a.starts_at||a.created_at)-Date.parse(b.starts_at||b.created_at);
const waitingOf=L=>(L||[]).filter(b=>stateOf(b)=='pending').sort((a,b)=>Date.parse(a.expires_at)-Date.parse(b.expires_at));
const nextOf=L=>(L||[]).filter(isNext).sort(byStart);
const BSTATE={pending:['ממתינה לאישור','bl'],approved:['אושרה',''],declined:['לא אושרה','g'],expired:['לא נענתה בזמן','g'],cancelled:['בוטלה','g'],withdrawn:['העסק ביטל','g']};
const bookPill=b=>{const [t,c]=BSTATE[stateOf(b)];return `<span class="pill ${c}">${t}</span>${b.offer_open?` <span class="pill">${b.offer=='free'?'אימון חינם':'50% הנחה'}</span>`:''}`};
const bookPic=(b,px)=>b.photo?`<img class="tile" src="${esc(b.photo)}" alt="" style="width:${px}px;height:${px}px">`:`<span class="tile t-p" style="width:${px}px;height:${px}px">${ic('cal')}</span>`;
const introTag=b=>b.kind=='intro'?'<span class="small b" style="color:var(--blue)">שיחת היכרות</span>':'';
const bookRow=b=>`<button class="card row" data-act="booking:${b.id}" style="width:100%;text-align:start">${bookPic(b,52)}<span class="col grow who"><bdi class="b">${esc(b.service)}</bdi><bdi class="small">${esc(b.business)}</bdi>${introTag(b)}<span class="small">${whenText(b)}</span><span style="margin-top:4px">${bookPill(b)}</span></span>${ic('chev')}</button>`;
const callBtn=b=>b.phone?`<button class="btn ghost" data-act="call:${esc(b.phone)}">${ic('call')}להתקשר</button>`:'';

/* asking for one service: a class at one of its times, a session at a time of one's choice, or a pass, course or membership without a time */
const SOON=15*MIN; /* our server refuses anything that starts within 10 minutes */
const slotsOf=l=>Array.from({length:15},(_,i)=>today()+i*DAY_MS).flatMap(d=>(l.times||[]).filter(t=>t.day==new Date(d).getUTCDay()).map(t=>d+mins(t.at)*MIN)).filter(w=>timeOf(w)>Date.now()+SOON).sort((a,b)=>a-b).slice(0,8);
const askedService=()=>{const p=placeOf(S.place);return p&&p.live?{p,l:p.biz.listings.find(l=>l.id==S.svc)}:{}};
/* the chosen time, or null while there is none */
function askedAt(l){
 if((l.times||[]).length)return slotsOf(l).includes(S.ask.slot)?timeOf(S.ask.slot):null;
 return S.ask.at?timeOf(today()+S.ask.day*DAY_MS+mins(S.ask.at)*MIN):null;
}
const hoursThatDay=b=>{if(!b.open_hours)return '';const h=b.open_hours[new Date(today()+S.ask.day*DAY_MS).getUTCDay()];return h?`<span>שעות הפעילות ביום הזה:</span> <span dir="ltr">${h[0]} – ${h[1]}</span>`:'<span>לפי שעות הפעילות סגור ביום הזה. אפשר לבקש, והעסק יחליט.</span>'};
const askTime=(b,l)=>(l.times||[]).length?`<h3 class="st">באיזה מועד?</h3><div class="card list">${slotsOf(l).map(w=>`<button class="it" data-act="askslot:${w}" role="radio" aria-checked="${S.ask.slot==w}" style="width:100%;text-align:start;min-height:52px">${ic('cal')}<span class="grow ${S.ask.slot==w?'b':''}">${wallDay(w)}</span><span class="b">${wallClock(w)}</span>${S.ask.slot==w?`<span class="done">${ic('check')}</span>`:''}</button>`).join('')}</div>`
 :`<h3 class="st">באיזה יום?</h3><div class="days">${Array.from({length:7},(_,i)=>today()+i*DAY_MS).map((d,i)=>`<button class="day ${S.ask.day==i?'on':''}" data-act="askday:${i}" aria-pressed="${S.ask.day==i}"><small>${dayTag(new Date(d).getUTCDay())}</small>${new Date(d).getUTCDate()}</button>`).join('')}</div>
 <h3 class="st">באיזו שעה?</h3><div class="field" style="margin:0"><input id="askat" type="time" step="300" value="${S.ask.at}" aria-label="שעה" style="border:0"></div>${hoursThatDay(b)?`<p class="note" style="margin:8px 0 0">${hoursThatDay(b)}</p>`:''}`;
const HOW_BOOKING=[['msg','הבקשה נשלחת לעסק','הוא צריך לענות תוך 20 דקות, ולכל היותר 30.'],['check','העסק מאשר','מקבלים התראה וקוד להזמנה.'],['clock','לא ענו בזמן?','הבקשה מתבטלת לבד, ואפשר לבחור מועד או מקום אחר.'],['wallet','עכשיו לא מחייבים אתכם','אחרי האישור משלמים ישירות לעסק.']];
/* the call they had with this business, or the one on its way */
const introWith=biz=>{const L=(S.book.t||[]).filter(b=>b.kind=='intro'&&b.business_id==biz.id);
 return {done:L.find(b=>b.status=='approved'&&b.starts_at&&Date.parse(b.starts_at)<=Date.now()),open:L.find(b=>stateOf(b)=='pending'||b.status=='approved'&&Date.parse(b.starts_at)>Date.now())}};
const needsIntro=(p,l)=>oneOnOne(p,l)&&!introWith(p.biz).done;
const HOW_PERSONAL=(p,l)=>[['msg','הבקשה נשלחת למאמן','יש לו עד 24 שעות לענות.'],
 ...needsIntro(p,l)?[['call','קודם שיחת היכרות','המאמן קובע מתי, ואתם מכירים ומתאימים ציפיות.'],['cal','אחרי השיחה מתכננים את האימונים','שולחים בקשה לאימון, והמאמן קובע אותו לפי מה שסיכמתם.']]
 :[l.kind=='session'?['cal','המאמן קובע את המועד','מקבלים התראה עם היום והשעה.']:['check','המאמן מאשר','מקבלים התראה, והליווי מתחיל.']],
 ['clock','לא ענה בזמן?','הבקשה מתבטלת לבד, ואפשר לפנות למאמן אחר.'],HOW_BOOKING[3]];
const noteMust=(p,l)=>l.kind=='session'||needsIntro(p,l);
const askNote=(p,l)=>`<div class="field" style="margin-top:14px"><label for="f-anote">${noteMust(p,l)?'מתי נוח לכם, ומה כדאי שהמאמן ידע?':'מה כדאי שהמאמן ידע? (לא חובה)'}</label><textarea id="f-anote" data-f="anote" maxlength="300" dir="auto" style="min-height:120px" placeholder="${noteMust(p,l)?'למשל: ימי שני ורביעי אחרי 17:00. מתאמן לטריאתלון הראשון שלי.':'למשל: המטרה שלכם, ניסיון קודם ופציעות'}"></textarea></div>${ferr('anote')}`;
/* what this request costs, and whether it can be paid in the app. Coaching renews every month, so it needs a card. */
const askPay=(p,l,price)=>S.payOpen&&price>0&&(l.kind!='online'||needsIntro(p,l))?payPick(price,'כרטיס אשראי'):'';
const askCredits=(p,l,price)=>!!askPay(p,l,price)&&payCredits(price);
const CREDITS_NOW='הקרדיט נשמר להזמנה הזו. אם היא לא מאושרת, הוא חוזר לארנק.';
const askPrice=(p,l)=>{const g=askGift(p,l);return needsIntro(p,l)?introOf(p.biz):g&&S.ask.gift?giftPrice(g,l):l.price_agorot};
const payHow=(p,l)=>{const n=askPrice(p,l);return needsIntro(p,l)||!askPay(p,l,n)?HOW_BOOKING[3]:askCredits(p,l,n)?['coin','משלמים בקרדיט',CREDITS_NOW]:['card',HOW_BOOKING[3][1],'מחייבים את הכרטיס רק אחרי האימון.']};
const introSheet=(p,l)=>sheet('קודם שיחת היכרות',`<p style="margin:0 0 12px">לפני שמתחילים להתאמן, חובה לדבר פעם אחת עם המאמן, כדי להכיר ולהבין מה מתאים לכם.</p>
 <div class="card row" style="background:var(--lime)">${ic('call')}<span class="b grow">מחיר השיחה</span><span class="b" style="font-size:28px">${introPaid(introOf(p.biz))}</span></div>${askPay(p,l,introOf(p.biz))}
 <p class="small" style="margin:12px 0 16px">${askCredits(p,l,introOf(p.biz))?`<span>${CREDITS_NOW}</span> `:introOf(p.biz)?'<span>עכשיו לא מחייבים אתכם. אחרי שהמאמן מאשר, משלמים לו על השיחה.</span> ':''}<span>המחיר של האימון עצמו משולם בנפרד, אחרי שמחליטים להמשיך.</span></p>
 <button class="btn lime" data-act="introok" ${S.busy?'disabled':''}>אישור ושליחת הבקשה</button><button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="close">חזרה</button>`);
V['t-ask']=()=>{const {p,l}=askedService();if(!l)return `<div class="screen"><div class="body">${back('t-search','')}${S.user&&S.places===undefined?placesState():emptyCard('השירות הזה כבר לא מוצע','')}</div></div>`;
 if(isPaused(p))return `<div class="screen"><div class="body">${back('t-service','בקשת הזמנה')}${pausedNote()}</div></div>`;
 if(needsIntro(p,l)){const o=introWith(p.biz).open,page=x=>`<div class="screen"><div class="body">${back('t-service','בקשת הזמנה')}${x}</div></div>${S.sheet}`;
  if(o)return page(`<div class="card"><div class="b">קודם שיחת היכרות</div><p class="small" style="margin:4px 0 12px">כבר ביקשתם שיחה עם המאמן הזה. אחריה אפשר לשלוח בקשה לאימון.</p></div>${bookRow(o)}`);
  if(introOf(p.biz)==null)return page(emptyCard('עוד אי אפשר לשלוח בקשה','המאמן עוד לא קבע מחיר לשיחת ההיכרות. נסו שוב מאוחר יותר.'))}
 const g=askGift(p,l);return `<div class="screen"><div class="body">${back('t-service','בקשת הזמנה')}
 <div class="card row">${bookPic({photo:l.photo||p.img},52)}<span class="col grow" style="min-width:0"><bdi class="b">${esc(l.name)}</bdi><bdi class="small">${p.name}</bdi></span><span class="b">${g&&S.ask.gift?giftPrice(g,l)?paid(giftPrice(g,l)):'חינם':paid(l.price_agorot)}<span class="small" style="display:block">${priceFor(l)}</span></span></div>
 ${g?`<div class="card row" style="margin-top:10px;background:var(--lime)"><span class="col grow"><span class="b">להשתמש במתנה מהעסק</span><span style="font-size:14px">${g.offer=='free'?'אימון חינם':'50% הנחה'}</span></span>${sw(S.ask.gift,'askgift')}</div>`:''}
 ${oneOnOne(p,l)?askNote(p,l):l.kind=='session'?askTime(p.biz,l):''}
 ${needsIntro(p,l)?'':askPay(p,l,askPrice(p,l))}
 <h3 class="st">מה קורה עכשיו?</h3>${infoList([...(oneOnOne(p,l)?HOW_PERSONAL(p,l):HOW_BOOKING).slice(0,-1),payHow(p,l)])}
</div><div class="foot"><button class="btn lime" data-act="asksend" ${S.busy?'disabled':''}>${S.busy=='ask'?'שולחים…':'שליחת בקשה'}</button></div></div>${S.sheet}`};
function sendAsk(introAgreed){
 const {p,l}=askedService();if(S.busy||!l)return;
 const mine=oneOnOne(p,l),note=mine?val('anote'):'',timed=l.kind=='session'&&!mine,at=timed?askedAt(l):null;
 S.err=mine&&noteMust(p,l)&&!note?{anote:ERRORS.missing_note}:{};if(S.err.anote){S.sheet='';render();return phone.querySelector('#f-anote').focus()}
 if(timed){if(!at)return toast('בחרו מועד',true);if(at<Date.now()+SOON)return toast(ERRORS.too_soon,true)}
 if(S.user.business&&S.user.business.id==p.biz.id)return toast('זה העסק שלכם',true);
 const intro=mine&&needsIntro(p,l);if(intro&&!introAgreed){S.sheet=introSheet(p,l);return render()}
 S.busy='ask';S.sheet='';render();native({type:'booking:new',listing:l.id,startsAt:at&&new Date(at).toISOString(),gift:S.ask.gift&&(askGift(p,l)||{}).id||null,note:note||null,intro:intro?introOf(p.biz):null,credits:askCredits(p,l,askPrice(p,l)),lang:S.ui});
}

/* one booking, from the customer's side */
const HEAD={pending:['clock','t-b','הבקשה נשלחה','מחכים לתשובה של העסק'],approved:['check','t-l','ההזמנה אושרה','מחכים לכם שם'],online:['check','t-l','הליווי פעיל','המאמן מאשר כל חודש.'],remote:['check','t-l','ההזמנה אושרה','נפגשים אונליין'],call:['check','t-l','שיחת ההיכרות נקבעה','מתקשרים למאמן במועד הזה'],called:['check','t-l','שיחת ההיכרות התקיימה','עכשיו מתכננים את האימונים'],asked:['clock','t-b','הבקשה נשלחה','מחכים לתשובה של המאמן'],refused:['alert','t-k','הבקשה לא אושרה','המאמן לא יכול לקבל אתכם כרגע. לא חויבתם.'],arrived:['check','t-l','ההגעה אושרה','הקוד התקבל. אימון נעים!'],declined:['alert','t-k','ההזמנה לא אושרה','העסק לא יכול לקבל אתכם במועד הזה. לא חויבתם.'],expired:['clock','t-k','העסק לא ענה בזמן','הבקשה בוטלה ולא חויבתם. אפשר לבחור מועד אחר או להתקשר.'],cancelled:['alert','t-k','ההזמנה בוטלה','לא חויבתם.'],withdrawn:['alert','t-k','העסק ביטל את ההזמנה','מגיע לכם החזר מלא. אם כבר שילמתם, העסק מחזיר לכם הכול.']};
/* what the business gave for cancelling. It is used by booking there again: askGift */
const giftCard=b=>b.offer_open?`<div class="card" style="background:var(--lime)"><div class="b" style="font-size:20px">${b.offer=='free'?'העסק נתן לכם אימון חינם':'העסק נתן לכם 50% הנחה על אימון אחר'}</div><p style="margin:4px 0 12px;font-size:15px"><span>${b.offer=='free'?`לכל אימון בודד שם, עד ${paid(b.price_agorot)}.`:'לכל אימון בודד שם.'}</span> <span>בתוקף עד</span> <span class="b">${longDate(b.offer_until)}</span></p><button class="btn sm" style="background:var(--ink)" data-act="usegift">לבחור אימון</button></div>`:b.offer?'<p class="note" style="text-align:center;margin:0 0 12px">המתנה מהעסק נוצלה, או שהתוקף שלה עבר.</p>':'';
const giftPrice=(g,l)=>g.offer=='free'?0:Math.round(l.price_agorot/2);
const askGift=(p,l)=>l.kind=='session'&&(S.book.t||[]).find(b=>b.offer_open&&b.business_id==p.biz.id&&(b.offer=='half'||l.price_agorot<=b.price_agorot));
const bookPrice=b=>(b.gift||b.kind=='intro')&&!b.price_agorot?'חינם':paid(b.price_agorot);
/* ---------- showing up (migration 016) ----------
   In person: the customer shows a barcode and the business scans it; the digits below are for when the camera does not work.
   Online: the digits only, said or sent to the coach after each session. Online coaching is also confirmed every month by the coach,
   and has a barcode only for a session in person. Whatever has more than one visit gets a new code after each. */
const remote=b=>b.kind=='online'||b.mode=='online';
const came=b=>once(b)&&b.used>0;
const usedUp=b=>b.sessions!=null&&!once(b)&&b.used>=b.sessions;
const endOf=b=>Date.parse(b.starts_at)+(b.minutes||60)*MIN;
const codeOpen=b=>stateOf(b)=='approved'&&!usedUp(b)&&(!once(b)||!b.used&&Date.parse(b.starts_at)-120*MIN<=Date.now()&&Date.now()<endOf(b)+2*DAY_MS);
const lateCode=b=>once(b)&&codeOpen(b)&&endOf(b)<Date.now();
const atTime=t=>{const w=wallOf(Date.parse(t));return `<span>${wallDay(w)}</span> · <span>${wallClock(w)}</span>`};
const codeText=b=>esc((b.code||'').replace(/^FD-(\d{3})/,'$1 '));
const bigCode=b=>`<div class="code" style="margin-top:12px" dir="ltr">${codeText(b)}</div>`;
const visitCount=b=>b.sessions?`<span>${`${b.used} מתוך ${b.sessions} כניסות`}</span>`:b.used?`<span>${b.used==1?'כניסה אחת':`${b.used} כניסות`}</span>`:'<span>עוד אין כניסות</span>';
const visitList=b=>(b.visits||[]).length?`<h3 class="st">${b.kind=='online'?'מה אושר':'הכניסות שלכם'}</h3><div class="card list">${b.visits.map(v=>`<div class="it"><span class="done">${ic('check')}</span><span class="col grow"><span class="b">${v.month?`חודש ${v.month}`:b.kind=='online'?'מפגש פנים אל פנים':'כניסה'}</span><span class="small">${atTime(v.at)}</span></span></div>`).join('')}</div><button class="small b" style="display:block;margin:4px auto 0;color:var(--blue);min-height:44px" data-act="contact">משהו לא נכון? כתבו לנו</button>`:'';
const HOW_CODE=[['msg','אומרים','מקריאים את 6 הספרות למאמן בסוף המפגש.'],['edit','כותבים','שולחים לו אותן בהודעה.']];
const codeCard=(b,text)=>`<div class="card" style="text-align:center;padding:22px"><div class="b">${b.kind=='online'?'הקוד למפגש הבא':'הקוד שלכם'}</div>${bigCode(b)}<p class="small" style="margin:6px 0 0">${text}</p></div>`;
const arrivalCard=b=>{
 if(b.kind=='online'){const due=b.months_due>0;return `<div class="card" style="background:${due?'var(--blue2)':'var(--lime)'}"><div class="b" style="font-size:20px">${`חודש ${b.months_done+(due?1:0)}`}</div><p style="margin:4px 0 0;font-size:15px">${due?'מחכה לאישור של המאמן. נעדכן אתכם כשהוא מאשר.':'המאמן אישר את החודש הזה.'}</p></div>
 ${codeCard(b,'אחרי כל מפגש נותנים למאמן את הקוד. למפגש הבא מופיע קוד חדש.')}<h3 class="st">איך נותנים את הקוד?</h3>${infoList(HOW_CODE)}
 <details class="card meet" style="margin-top:10px"><summary><span class="b grow">נפגשים פנים אל פנים?</span><span class="small b" style="color:var(--blue)">הצגת הברקוד</span></summary><div style="text-align:center;margin-top:12px">${qr(b.code||'')}<p class="small" style="margin:10px 0 0">המאמן סורק את הברקוד במקום.</p></div></details>${visitList(b)}`}
 if(came(b))return b.kind=='intro'?'':visitList(b);
 if(usedUp(b))return `<div class="card"><div class="b" style="font-size:20px">כל הכניסות נוצלו</div><p class="small" style="margin:4px 0 0">${visitCount(b)}</p></div>${visitList(b)}`;
 if(once(b)&&!codeOpen(b)&&endOf(b)<Date.now())return '<p class="note" style="text-align:center;margin:0">הקוד לא נמסר לעסק בזמן, ולכן ההגעה לא אושרה.</p>';
 const late=lateCode(b)?'<div class="card" style="background:var(--lime)"><div class="b">עוד לא נתתם את הקוד</div><p style="margin:4px 0 0;font-size:15px">אם הייתם באימון, תנו אותו לעסק. אפשר עד יומיים אחרי האימון.</p></div>':'';
 if(remote(b))return `${late}${codeCard(b,b.kind=='intro'?'נותנים את הקוד למאמן בסוף השיחה.':b.kind=='session'?'נותנים את הקוד למאמן רק אחרי שהאימון התקיים.':'אחרי כל מפגש נותנים למאמן את הקוד. למפגש הבא מופיע קוד חדש.')}${once(b)?'':`<p class="b" style="margin:10px 0 0;text-align:center">${visitCount(b)}</p>`}<h3 class="st">איך נותנים את הקוד?</h3>${infoList(HOW_CODE)}${visitList(b)}`;
 return `${late}<div class="card" style="text-align:center;padding:22px">${qr(b.code||'')}<p class="b" style="margin:12px 0 0">מראים את הברקוד בכניסה, והעסק סורק אותו</p><p class="small" style="margin:4px 0 0">${b.kind=='session'?'מראים אותו רק כשמגיעים לאימון.':'אחרי כל כניסה מופיע ברקוד חדש.'}</p>${b.kind=='session'?'':`<p class="b" style="margin:10px 0 0">${visitCount(b)}</p>`}</div>
 <div class="card row"><span class="col grow"><span class="b">הסריקה לא עובדת?</span><span class="small">נותנים לעסק את הספרות האלה.</span></span><span class="code" style="font-size:22px;letter-spacing:2px" dir="ltr">${codeText(b)}</span></div>${visitList(b)}`};
const noteCard=(b,title,on)=>`<div class="card" style="margin-top:10px${on?`;background:${on}`:''}"><div class="small b">${title}</div><p style="margin:4px 0 0;font-size:15px;white-space:pre-line"><bdi>${esc(b.note)}</bdi></p></div>`;
const bookingPage=b=>{const st=stateOf(b),[i,cls,title,sub]=HEAD[st=='pending'&&b.personal?'asked':st=='declined'&&b.personal?'refused':st!='approved'?st:b.kind=='online'?'online':b.kind=='intro'?Date.parse(b.starts_at)<=Date.now()?'called':'call':came(b)?'arrived':remote(b)?'remote':st],open=st=='pending'||isNext(b)&&!came(b);return `
 <div style="text-align:center"><span class="tile ${cls}" style="width:64px;height:64px;border-radius:50%;margin:0 auto">${ic(i)}</span><h2 class="t" style="margin-top:12px">${title}</h2><p class="sub">${sub}</p></div>
 ${st=='pending'?`<div class="card" style="background:var(--blue2)"><div class="b" style="font-size:20px;color:var(--blue)">${leftText(b)}</div><p style="margin:4px 0 0;font-size:15px">אם העסק לא עונה עד אז, הבקשה מתבטלת לבד ולא מחייבים אתכם. נעדכן בהתראה.</p></div>`:''}
 ${st=='approved'&&b.personal&&once(b)&&open?`<div class="card" style="background:var(--lime)"><div class="b" style="font-size:20px">${whenText(b)}</div><p style="margin:4px 0 0;font-size:15px">זה המועד שהמאמן קבע. לא מתאים? אפשר לבטל ולבקש מועד אחר.</p></div>`:''}
 ${st=='approved'&&b.kind=='intro'&&Date.parse(b.starts_at)<=Date.now()&&b.listing_id?`<div class="card" style="background:var(--lime)"><div class="b" style="font-size:20px">רוצים להמשיך?</div><p style="margin:4px 0 12px;font-size:15px">שלחו בקשה לאימון, וכתבו מה סיכמתם בשיחה.</p><button class="btn sm" style="background:var(--ink)" data-act="afterintro">בקשה לאימון</button></div>`:''}
 ${st=='withdrawn'?giftCard(b):''}
 ${st=='approved'?arrivalCard(b):''}
 <div class="card row" style="margin-top:12px">${bookPic(b,52)}<span class="col grow who"><bdi class="b">${esc(b.service)}</bdi><bdi class="small">${esc(b.business)}</bdi>${introTag(b)}<span class="small">${whenText(b)}</span></span><span class="b">${bookPrice(b)}</span></div>
 ${b.note&&st=='pending'?noteCard(b,'מה שכתבתם'):''}
 ${!remote(b)&&b.address?`<div class="card row" style="margin-top:10px"><span class="tile t-l" style="width:44px;height:44px;border-radius:12px">${ic('pin')}</span><bdi class="b grow">${areaOf(b)}</bdi></div>`:''}
 <div class="row" style="gap:10px;margin-top:10px">${callBtn(b)}${b.lat!=null&&b.address&&!remote(b)?`<button class="btn ghost" data-act="route:${b.lat},${b.lng}">${ic('pin')}ניווט</button>`:''}</div>
 ${open?`<button class="small b" style="display:block;margin:14px auto 0;color:#B3261E;min-height:44px" data-act="bkcancel">${st=='pending'?'ביטול הבקשה':'ביטול ההזמנה'}</button>`:`${st=='withdrawn'?`<button class="btn ${b.offer_open?'ghost':''}" style="margin-top:12px" data-act="rate">${ic('star2')}לדרג ולכתוב ביקורת</button>`:''}<button class="btn ${st=='withdrawn'?'ghost':''}" style="margin-top:${st=='withdrawn'?8:12}px" data-go="t-search">לחפש משהו אחר</button>`}`};
const bookingOnPage=()=>(S.book.t||[]).find(b=>b.id==S.bk)||(S.user?null:sampleBooking('galim','approved'));
V['t-ticket']=()=>{const b=bookingOnPage();return `<div class="screen"><div class="body">${back('t-home','ההזמנה שלי')}${b?bookingPage(b):bookState('t','ההזמנה הזו לא נמצאה','')}</div>${tTabs('t-home')}</div>${S.sheet}`};
const bookState=(side,title,text)=>S.book[side]===undefined?'<p class="sub">טוענים…</p>':S.book[side]===null?'<div class="card"><div class="b">לא הצלחנו לטעון את ההזמנות</div><button class="btn sm" style="margin-top:12px" data-act="bkload">לנסות שוב</button></div>':emptyCard(title,text);
V['t-bookings']=()=>{const L=S.book.t||[],up=[...waitingOf(L),...nextOf(L),...L.filter(b=>b.offer_open)],old=L.filter(b=>!up.includes(b));return `<div class="screen"><div class="body">${back('t-profile','ההזמנות שלי')}
 ${up.map(bookRow).join('')}
 ${old.length?`<h3 class="st">הזמנות קודמות</h3>${old.map(bookRow).join('')}`:''}
 ${L.length?'':S.user&&!S.book.t?bookState('t'):`<div class="card"><div class="b">עוד אין הזמנות</div><p class="small" style="margin:4px 0 12px">אימון שתזמינו יופיע כאן, עם קוד הכניסה שלו.</p><button class="btn sm" data-go="t-now">מה פתוח עכשיו?</button></div>`}
</div>${tTabs('t-profile')}</div>${S.sheet}`};
/* on the home page: what is waiting for an answer, or else the next one */
const homeBooking=()=>{const b=waitingOf(S.book.t)[0]||nextOf(S.book.t).find(b=>b.starts_at)||(S.book.t||[]).find(b=>b.offer_open);return b?`<h3 class="st">ההזמנה שלי <button data-go="t-bookings" style="min-height:44px">כל ההזמנות</button></h3>${bookRow(b)}`:''};
const cancelSheet=(title,text,act,yes)=>sheet(title,`<p style="margin:0 0 16px">${text}</p><button class="btn" style="background:#B3261E" data-act="${act}">${yes}</button><button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="close">חזרה</button>`);

/* the business's side: who is asking, and two buttons */
const customerFace=(b,px)=>b.customer_photo?`<img class="av" src="${esc(b.customer_photo)}" alt="" style="width:${px}px;height:${px}px">`:`<span class="av b" style="width:${px}px;height:${px}px">${esc([...tr(b.customer||'?')][0])}</span>`;
const customerRow=(b,side,px)=>`${customerFace(b,px)}<span class="col grow who"><bdi class="b" style="font-size:17px">${esc(b.customer||'')}</bdi>${side=='s'?`<bdi class="small b">${esc(b.business)}</bdi>`:''}<bdi class="small">${esc(b.service)}</bdi>${introTag(b)}<span class="small">${whenText(b)}</span>${b.gift?'<span class="pill" style="align-self:flex-start;margin-top:4px">מתנה מכם</span>':''}</span><span class="b">${bookPrice(b)}</span>`;
const askCard=(b,side)=>`<div class="card" style="border:2px solid var(--blue)"><div class="row">${customerRow(b,side,56)}</div>
 ${b.note?noteCard(b,'מה הלקוח כתב','var(--paper)'):''}
 <div class="row" style="gap:6px;margin-top:10px;color:var(--blue)">${ic('clock')}<span class="b">${leftText(b)}</span></div>
 <div class="row" style="gap:10px;margin-top:10px"><button class="btn lime" data-act="bkyes:${b.id}" ${S.busy?'disabled':''}>${b.personal&&once(b)?`${ic('cal')}<span>קביעת מועד</span>`:`${ic('check')}אישור`}</button><button class="btn ghost" style="background:var(--paper)" data-act="bkno:${b.id}" ${S.busy?'disabled':''}>דחייה</button></div></div>`;
const arrivalPill=b=>b.kind=='intro'&&came(b)?`<span class="pill">${ic('check')}<span>השיחה התקיימה</span></span>`:b.kind=='online'?(b.months_done?`<span class="pill">${`חודש ${b.months_done} אושר`}</span>`:''):came(b)?`<span class="pill">${ic('check')}<span>הגיע/ה</span></span>`:b.kind=='session'?'':`<span class="pill">${visitCount(b)}</span>`;
const comingRow=(b,side)=>{const off=isNext(b)&&!came(b),mine=stateOf(b)=='approved',due=mine&&b.months_due>0,code=codeOpen(b);return `<div class="card"><div class="row">${customerRow(b,side,44)}</div><div class="row" style="margin-top:8px">${mine?arrivalPill(b):''}<span class="grow"></span>${off?`<button class="small b" style="color:#B3261E;min-height:44px" data-act="bkoff:${b.id}">ביטול</button>`:''}</div>
 ${due||code?`<div class="row" style="gap:10px;margin-top:4px">${due?`<button class="btn lime" data-act="month:${b.id}">${ic('check')}<span>${`אישור חודש ${b.months_done+1}`}</span></button>`:''}${code?`<button class="btn ghost" style="background:var(--paper)" data-act="visit:${b.id}">${remote(b)?'קוד ממפגש':'סריקת ברקוד'}</button>`:''}</div>`:''}</div>`};
const alertsCard=()=>S.user&&inApp()&&!WEB&&S.news.allowed===false?`<div class="card" style="background:var(--lime)"><div class="b" style="font-size:17px">כדי לא לפספס הזמנות</div><p style="margin:4px 0 12px;font-size:15px">מפעילים התראות, ויודעים מיד כשמישהו מבקש להזמין. לשיעור יש 30 דקות לענות, ולאימון אישי 24 שעות.</p><button class="btn sm" style="background:var(--ink)" data-act="${S.news.denied?'locset':'pushon'}">${S.news.denied?'פתיחת ההגדרות':'הפעלת התראות'}</button></div>`:'';
/* what needs an answer always comes first; `between` is what the page shows before the upcoming ones */
const bookingsPart=(side,between='')=>{const L=S.book[side],wait=waitingOf(L),due=(L||[]).filter(b=>stateOf(b)=='approved'&&b.months_due>0).sort(byStart),late=(L||[]).filter(lateCode).sort(byStart),next=nextOf(L).filter(b=>!due.includes(b));return `${wait.length?`<h3 class="st">מחכים לתשובה שלכם <span class="small">${wait.length}</span></h3>${wait.map(b=>askCard(b,side)).join('')}`:''}${between}${due.length?`<h3 class="st">לאשר את החודש <span class="small">${due.length}</span></h3>${due.map(b=>comingRow(b,side)).join('')}`:''}${late.length?`<h3 class="st">עוד לא קיבלתם קוד <span class="small">${late.length}</span></h3><p class="small" style="margin:-4px 0 8px">האימון נגמר. אפשר להזין את הקוד עד יומיים אחריו.</p>${late.map(b=>comingRow(b,side)).join('')}`:''}${next.length?`<h3 class="st">הזמנות קרובות <span class="small">${next.length}</span></h3>${next.slice(0,20).map(b=>comingRow(b,side)).join('')}`:''}`};
/* a one-on-one session was asked for without an hour, so approving it means choosing one */
const isoDay=wall=>new Date(wall).toISOString().slice(0,10);
const whenSheet=()=>{const b=S.visit;return sheet(b.kind=='intro'?'מתי מדברים?':'מתי נפגשים?',`<div class="row" style="margin:6px 0 14px">${customerRow(b,bookSide(),44)}</div>${b.note?noteCard(b,'מה הלקוח כתב','var(--paper)'):''}
 <div style="height:14px"></div>${field('wday','יום',`type="date" min="${isoDay(today())}" max="${isoDay(today()+59*DAY_MS)}"`)}${field('wat','שעה','type="time" step="300"')}
 <p class="note" style="margin:0 0 14px">${b.kind=='intro'?'הלקוח מקבל את המועד בהתראה, ומתקשר אליכם אז.':'הלקוח מקבל את המועד בהתראה, ויכול לבטל אם הוא לא מתאים.'}</p>
 <button class="btn lime" data-act="whenok" ${S.busy?'disabled':''}>${ic('check')}אישור ושליחת המועד</button><button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="close">חזרה</button>`)};
function approve(id){
 const b=(S.book[bookSide()]||[]).find(b=>b.id==id);if(!b||!(b.personal&&once(b)))return answer(id,true);
 S.visit=b;S.err={};S.f.wday=isoDay(today()+DAY_MS);S.f.wat='18:00';S.sheet=whenSheet();render();
}
function sendWhen(){
 const day=val('wday'),at=val('wat'),t=day&&at&&timeOf(Date.parse(day+'T00:00Z')+mins(at)*MIN);
 S.err=!t?{wat:'בחרו יום ושעה'}:t<Date.now()+SOON?{wat:ERRORS.too_soon}:t>Date.now()+60*DAY_MS?{wday:ERRORS.bad_time}:{};
 if(Object.keys(S.err).length){S.sheet=whenSheet();return render()}
 answer(S.visit.id,true,new Date(t).toISOString());
}
/* Entering a code: on its own page, where any customer's code works, or in a sheet for the booking they picked.
   In person the camera comes first. From an online session there is nothing to scan.
   The website has no camera, so there the digits are typed. */
const codeField=b=>field('vcode',WEB||b&&remote(b)?'6 הספרות של הלקוח':'או 6 הספרות, אם הסריקה לא עובדת','inputmode="numeric" autocomplete="off" maxlength="9" class="vcode"',1);
const camBtn=(cls,style='')=>`<button class="btn ${cls}" style="${style}" data-act="camera">${ic('qr')}סריקת הברקוד</button>`;
const okBtn=cls=>`<button class="btn ${cls}" ${cls=='ghost'?'style="background:var(--paper)"':''} data-act="visitok" ${S.busy?'disabled':''}>${ic('check')}${S.busy=='visit'?'בודקים…':'אישור לפי הספרות'}</button>`;
const codeForm=b=>WEB||b&&remote(b)?`${codeField(b)}${okBtn('lime')}${!WEB&&b.kind=='online'?camBtn('ghost','background:var(--paper);margin-top:8px'):''}`:`${camBtn('lime','margin-bottom:16px')}${codeField(b)}${okBtn('ghost')}`;
const visitSheet=()=>sheet(remote(S.visit)?'קוד מהלקוח':'אישור הגעה',`<div class="row" style="margin:6px 0 14px">${customerRow(S.visit,bookSide(),44)}</div>${codeForm(S.visit)}`);
const monthSheet=b=>sheet(`אישור חודש ${b.months_done+1}`,`<div class="row" style="margin:6px 0 14px">${customerRow(b,bookSide(),44)}</div><p style="margin:0 0 16px">האישור אומר שהליווי פעיל החודש. הלקוח מקבל על כך הודעה.</p><button class="btn lime" data-act="monthok:${b.id}" ${S.busy?'disabled':''}>${ic('check')}אישור</button><button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="close">חזרה</button>`);
function giveCode(code){
 if(S.busy)return;const digits=(code||val('vcode')).replace(/\D/g,''),b=S.sheet?S.visit:null,side=bookSide();
 if(digits.length!=6)return codeResult({error:'short_code'});
 S.f.vcode=digits;S.err={};
 if(!S.user){const x=S.book.p.find(x=>x.code=='FD-'+digits&&(!b||x.id==b.id)&&codeOpen(x));if(!x)return codeResult({error:'bad_code'});x.used++;x.visits=[{at:new Date().toISOString(),month:null},...x.visits];if(x.kind!='session')x.code='FD-'+String(1e6+(+digits*7+13)%1e6).slice(1);return codeResult({booking:x.id})}
 S.busy='visit';if(b)S.sheet=visitSheet();render();native({type:'booking:checkin',code:digits,booking:b&&b.id,side});
}
function codeResult({error,booking}){
 S.busy='';
 if(error){S.err={vcode:errorText(error)};if(S.sheet)S.sheet=visitSheet();render();return phone.querySelector('#f-vcode')?.focus()}
 S.err={};S.f.vcode='';S.got=booking;S.sheet='';toast('ההגעה אושרה');
}
function confirmMonth(id){
 if(S.busy)return;const side=bookSide();S.sheet='';
 if(!S.user){const b=S.book.p.find(b=>b.id==id);b.months_due--;b.months_done++;b.visits=[{at:new Date().toISOString(),month:b.months_done},...b.visits];return toast('החודש אושר, והלקוח קיבל הודעה')}
 S.busy='month';render();native({type:'booking:month',id,side});
}
/* cancelling something that was approved: the customer gets everything back, and the business says how it makes up for it */
const sellsSessions=b=>{if(b.kind=='intro')return false;const L=S.scr=='s-list'?((S.places||[]).find(x=>x.id==b.business_id)||{}).listings:S.services;return !L||L.some(l=>l.kind=='session')};
const wdChoice=(k,i,a,sub)=>`<button class="it" data-act="wdoffer:${k}" role="radio" aria-checked="${S.wd.offer==k}" style="width:100%;text-align:start;min-height:60px">${ic(i)}<span class="col grow"><span class="b">${a}</span><span class="small">${sub}</span></span>${S.wd.offer==k?`<span class="done">${ic('check')}</span>`:''}</button>`;
const withdrawSheet=()=>{const {b,offer}=S.wd,pick=!b.gift&&sellsSessions(b);return sheet('לבטל את ההזמנה?',`<p style="margin:0 0 12px"><span>הלקוח מקבל החזר מלא. אם כבר שילם לכם, אתם מחזירים לו הכול.</span></p>
 ${pick?`<div class="b" style="margin-bottom:4px">איך תפצו את הלקוח?</div><div class="list" role="radiogroup" aria-label="איך תפצו את הלקוח?">${wdChoice('free','heart','אימון חינם',`אימון בודד עד ${paid(b.price_agorot)}, תוך 60 יום`)}${wdChoice('half','coin','50% הנחה על אימון אחר','לכל אימון בודד אצלכם, תוך 60 יום')}${wdChoice('none','alert','בלי פיצוי','יש סיכוי גדול יותר לביקורת לא טובה, והיא מורידה את הדירוג שלכם.')}</div><p class="note" style="margin:10px 0 14px">בכל מקרה הלקוח יכול לכתוב עליכם ביקורת.</p>`
 :`<p class="note" style="margin:0 0 14px">${b.gift?'זו מתנה שנתתם ללקוח. היא תחזור אליו, והוא יוכל לבחור מועד אחר.':'הלקוח יכול לכתוב עליכם ביקורת.'}</p>`}
 <button class="btn" style="background:#B3261E" data-act="wdok" ${offer&&!S.busy?'':'disabled'}>ביטול ההזמנה</button><button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="close">חזרה</button>`)};
function withdraw(){
 const {b,offer}=S.wd,side=bookSide();if(S.busy)return;S.sheet='';
 if(!S.user){b.status='withdrawn';return toast('ההזמנה בוטלה, והלקוח קיבל הודעה')}
 S.busy='answer';render();native({type:'booking:withdraw',id:b.id,offer:offer=='none'?null:offer,side});
}
const answer=(id,ok,startsAt=null)=>{const side=bookSide();if(S.busy)return;S.sheet='';
 if(!S.user){const b=S.book.p.find(b=>b.id==id);b.status=ok?'approved':'declined';b.starts_at=startsAt||b.starts_at;return toast(ok?'ההזמנה אושרה':'ההזמנה נדחתה')}
 S.busy='answer';render();native({type:'booking:answer',id,ok,startsAt,side})};

/* which list the screen needs. A partner's is kept fresh on all their screens, so a new request is noticed at once. */
const bookSide=()=>S.scr=='s-list'?'s':S.scr[0]=='p'?S.user&&!S.user.business?'':'p':['t-home','t-bookings','t-ticket'].includes(S.scr)?'t':'';
const loadBookings=()=>{const side=bookSide();if(S.user&&side)native({type:'bookings:load',side})};
const SHOWS_BOOKINGS=['t-home','t-bookings','t-ticket','p-home','p-customers','p-scan','s-list'];
function gotBookings({side,bookings}){
 const old=S.book[side],fresh=old&&(bookings||[]).some(b=>stateOf(b)=='pending'&&!old.some(o=>o.id==b.id));
 if(bookings||!old)S.book[side]=bookings;
 loadBookedReview();
 if(side!=bookSide()||S.sheet||S.busy||typing())return;
 if(SHOWS_BOOKINGS.includes(S.scr)){if(JSON.stringify(old)!=JSON.stringify(S.book[side])||waitingOf(S.book[side]).length)render()}
 else if(fresh&&side=='p')toast('בקשת הזמנה חדשה מחכה לכם בלוח הבקרה');
}
/* their earlier review, if there is one, opens for editing instead of being replaced unseen */
function loadBookedReview(){const b=S.user&&S.scr=='t-ticket'&&bookingOnPage();if(b&&b.status=='withdrawn'&&(!S.reviews||S.reviews.biz!=b.business_id))loadReviews({id:b.business_id})}
function bookingResult({action,result,id}){
 if(action=='booking:checkin')return codeResult(result.status=='error'?{error:result.reason}:{booking:id});
 S.busy='';S.sheet='';
 if(result.status=='error'){if(['paused','no_intro','intro_changed'].includes(result.reason))loadPlaces();return toast(errorText(result.reason),true)}
 if(action=='booking:new'){S.bk=id;S.scr='t-home';hist.length=0;return go('t-ticket')} /* back never returns to a request that was sent */
 toast({approve:'ההזמנה אושרה',decline:'ההזמנה נדחתה','booking:cancel':'ההזמנה בוטלה','booking:month':'החודש אושר, והלקוח קיבל הודעה','booking:withdraw':'ההזמנה בוטלה, והלקוח קיבל הודעה'}[action]);
}
function openBooking({booking,side}){
 if(!S.user)return;
 if(side=='t'){S.role='t';S.bk=booking;return go('t-ticket')}
 if(side=='s')return S.user.staff?go('s-list'):undefined;
 S.role='p';go('p-home');
}
setInterval(()=>{if(document.visibilityState=='visible')loadBookings()},15e3);

/* without an account: the same screens with a made-up business that says yes after a few seconds */
function sampleBooking(place,status,o={}){
 const p=PLACES.find(x=>x.id==place),now=Date.now();
 return {id:'sample',business:p.name,address:tr('שד׳ הנשיא 112'),city:'חיפה',lat:SAMPLE_BIZ.lat,lng:SAMPLE_BIZ.lng,photo:null,phone:SAMPLE_BIZ.phone,service:p.cat,kind:'session',minutes:50,price_agorot:p.price*100,sessions:null,months:null,approved_at:new Date(now).toISOString(),used:0,months_done:0,months_due:0,visits:[],starts_at:new Date(timeOf(today()+DAY_MS+18*60*MIN)).toISOString(),code:'FD-482703',created_at:new Date(now).toISOString(),expires_at:new Date(now+30*MIN).toISOString(),mode:'place',personal:false,note:null,status,...o};
}
const samplePartner=()=>[sampleBooking('galim','pending',{id:'ask1',customer:'נועה לוי'}),
 sampleBooking('galim','pending',{id:'ask2',customer:'סאמי נסאר',service:tr('אימון טריאתלון אישי'),kind:'intro',mode:'online',minutes:30,starts_at:null,price_agorot:5000,personal:true,note:tr('ימי שני ורביעי אחרי 17:00. מתאמן לטריאתלון הראשון שלי.'),expires_at:new Date(Date.now()+22*60*MIN).toISOString()}),
 sampleBooking('galim','approved',{id:'b1',customer:'יעל ברק',starts_at:new Date(Math.ceil((Date.now()+10*MIN)/(15*MIN))*15*MIN).toISOString()}),
 sampleBooking('galim','approved',{id:'b2',customer:'דניאל מור',service:tr('כרטיסייה 10 כניסות'),kind:'pass',starts_at:null,price_agorot:69000,sessions:10,months:4,used:3,code:'FD-315940'}),
 sampleBooking('galim','approved',{id:'b3',customer:'אמל חורי',service:tr('ליווי ריצה וטריאתלון'),kind:'online',starts_at:null,price_agorot:39000,months_done:1,months_due:1,code:'FD-760218'})];
function askSample(place,o){
 const b=sampleBooking(place,'pending',o);S.book.t=[b];S.bk=b.id;S.scr='t-home';hist.length=0;go('t-ticket');
 setTimeout(()=>{if(S.user||b.status!='pending')return;b.status='approved';if(S.scr=='t-ticket'&&!S.sheet)toast('ההזמנה אושרה')},5e3);
}

/* ---------- partner ---------- */
/* the questions of every kind of business and every niche, in 4 languages: partner-form.js, shared with the website */
const PF=FITDAR_PARTNER,say=t=>PF.say(t,S.ui);
const lbl=t=>`<label class="b" style="font-size:14px;display:block;margin-bottom:8px">${t}</label>`;
const ferr=k=>S.err[k]?`<p class="ferr" style="margin:-6px 0 12px">${S.err[k]}</p>`:'';
/* S.biz holds what is picked, S.f what is typed. Every section of the business is a small form of its own. */
const bizName1=()=>field('bname','שם העסק','maxlength="120"');
const kindCards=()=>`<div class="card list pap" style="padding:0 16px;margin-bottom:14px" role="radiogroup" aria-label="סוג העסק">${PF.KINDS.map(k=>`<button class="it" style="width:100%;text-align:start" data-act="biz:${k.id}" role="radio" aria-checked="${S.biz.kind==k.id}"><span class="radio ${S.biz.kind==k.id?'on':''}"></span><span class="col grow"><span class="b">${say(k.t)}</span><span class="small">${say(PF.KIND_SUB[k.id])}</span></span></button>`).join('')}</div>${ferr('bkind')}
 <div class="row" style="margin:0 4px 14px"><span class="col grow"><span class="b">אנחנו עמותה או מלכ״ר</span><span class="small">עמותות ומלכ״רים לא משלמים לנו עמלה. נבקש אישור רשמי.</span></span>${sw(S.biz.nonprofit,'npo')}</div>`;
/* what they teach: typed and picked from a list. The sports of the search and the map come from it. */
const nicheField=()=>`${S.biz.niches.length?`<div class="chips wrap" style="margin-bottom:10px">${S.biz.niches.map(id=>`<button class="chip on" data-act="niche:${id}" aria-label="הסרה"><span>${say(PF.niche(id).t)}</span> ✕</button>`).join('')}</div>`:''}
 <div class="field town"><label for="niq">תחום האימון</label><input id="niq" role="combobox" aria-expanded="false" aria-controls="nil" autocomplete="off" autocorrect="off" spellcheck="false" maxlength="40" placeholder="למשל: פאדל, יוגה, טריאתלון"><div class="towns" id="nil" role="listbox"></div></div>${ferr('niche')}`;
function showNiches(input){
 const box=document.getElementById('nil'),L=PF.search(input.value).filter(n=>!S.biz.niches.includes(n.id)&&n.id!='other').concat(S.biz.niches.includes('other')?[]:PF.niche('other')).slice(0,40);
 box.innerHTML=L.map(n=>`<button type="button" role="option" data-act="niche:${n.id}">${sportIc(n.sport)}<span>${say(n.t)}</span></button>`).join('');
 input.setAttribute('aria-expanded','true');
 if(box.getBoundingClientRect().bottom>(window.visualViewport?.height||innerHeight)-8)input.closest('.field').scrollIntoView({block:'start'});
}
function pickNiche(id){
 const N=S.biz.niches;S.biz.niches=N.includes(id)?N.filter(x=>x!=id):[...N,id].slice(0,10);
 S.biz.cats=PF.sportsOf(S.biz.niches).filter(k=>SPORTS[k]);if(!S.biz.cats.length)S.biz.cats=['other'];delete S.err.niche;
}
const teamCount=()=>{const n=S.biz.facts['team.size']||1;return `<div class="row" style="justify-content:center;gap:18px"><button class="ib" data-act="tsize:-1" aria-label="פחות" style="font-size:26px;font-weight:700">−</button><b style="font-size:40px;min-width:64px;text-align:center" aria-live="polite">${n}</b><button class="ib" data-act="tsize:1" aria-label="עוד" style="font-size:26px;font-weight:700">+</button></div>`};
/* one question of partner-form.js: chips, or a field for a number or a few words */
const ask1=q=>{const v=S.biz.facts[q.id],k='q_'+q.id,opt=q.must?'':` <span class="small">(<span>לא חובה</span>)</span>`;
 if(!q.options.length)return field(k,`<span>${say(q.t)}</span>${opt}`,q.type=='n'?'inputmode="numeric" maxlength="4"':'maxlength="160" dir="auto"');
 return `<div style="margin-bottom:18px" role="group" aria-label="${esc(say(q.t))}">${lbl(`<span>${say(q.t)}</span>${opt}`)}<div class="chips wrap" style="margin-bottom:8px">${q.options.map(o=>{const on=q.type=='m'?(v||[]).includes(o.id):v===o.id;return `<button class="chip ${on?'on':''}" data-act="fact:${q.id}:${o.id}" aria-pressed="${on}">${say(o.t)}</button>`}).join('')}</div>${S.err[k]?`<p class="ferr" style="margin:0">${S.err[k]}</p>`:''}</div>`};
const setsOf=b=>[...PF.setsOf(b.niches||[]),'common'];
const specialQs=b=>setsOf(b).flatMap(x=>PF.questions(x,b.facts));
const answeredAll=(b,qs)=>qs.every(q=>!q.must||PF.answered((b.facts||{})[q.id]));
const amenChips=()=>`<h3 class="st">מה יש אצלכם?</h3><div class="chips wrap" style="margin-bottom:14px">${PF.AMENITIES.map(a=>{const on=(S.biz.facts.amenities||[]).includes(a.id);return `<button class="chip ${on?'on':''}" data-act="fact:amenities:${a.id}" aria-pressed="${on}">${say(a.t)}</button>`}).join('')}</div>`;
const bizPhone=l=>field('bphone',l,'type="tel" inputmode="tel" autocomplete="tel" placeholder="050-0000000"',1);
const nameFields=()=>`${bizName1()}${lbl('מה הכי מתאר אתכם?')}${kindCards()}${nicheField()}${bizPhone('טלפון, לצוות Fitdar ולמי שמזמינים אצלכם')}`;
/* only we see these */
const privateFields=()=>`${field('bmail','מייל של העסק','type="email" inputmode="email" autocomplete="email" maxlength="200"',1)}${field('breg','מספר עוסק, חברה או עמותה','inputmode="numeric" maxlength="12"',1)}<p class="note" style="margin:-4px 0 14px">${ic('lock')} רק הצוות של Fitdar רואה את המייל והמספר.</p>`;
const placeMode=()=>S.biz.facts[PF.MODE.id],online=()=>PF.isOnline(S.biz.facts);
/* in person, online or both; only a place has an address */
const placeFields=()=>`${ask1(PF.MODE)}${!placeMode()?'':online()?townField('bcity','עיר'):whereFields()}`;
const badPlace=()=>({['q_'+PF.MODE.id]:placeMode()?'':'צריך לענות כדי להמשיך',bcity:placeMode()?badTown('bcity'):'',baddr:placeMode()&&!online()?need('baddr'):''});
const whereFields=()=>`${townField('bcity','עיר')}
 ${field('baddr','רחוב ומספר','maxlength="160"')}
 ${S.biz.kind=='pt'?'<p class="note" style="margin:-4px 0 12px">כתבו את המקום שבו אתם מאמנים: סטודיו, חדר כושר או פארק. לא את הבית.</p>':''}
 <button class="btn ghost sm" style="width:100%;margin-bottom:8px;padding:9px 14px" data-act="geopin" ${S.busy?'disabled':''}>${ic('pin')}${S.busy=='pin'?'מאתרים…':S.biz.pin?'סימון מחדש':'אני בעסק עכשיו, לסמן במפה'}</button>
 <p class="note" style="margin:0 0 14px">${S.biz.pin?`<span class="pill">${ic('check')}המיקום המדויק סומן</span>`:'הכתובת קובעת איפה תופיעו במפה, אז חשוב שתהיה מדויקת.'}</p>`;
const langFields=()=>`${lbl('באילו שפות אתם נותנים שירות?')}${langChips('blang',S.blangs)}<p class="note" style="margin:8px 0 14px">סמנו את כל השפות. רק מתאמנים שמדברים לפחות אחת מהן יראו אתכם.</p>`;
const BIO_MIN=20,PHOTOS_MIN=3,PHOTOS_MAX=6,TEAM_MAX=20;
const bioFields=()=>`<div class="field"><label for="f-bbio">כמה מילים על העסק</label><textarea id="f-bbio" data-f="bbio" maxlength="1000" style="min-height:150px" placeholder="מי אתם, למי זה מתאים ומה מיוחד אצלכם"></textarea></div>${ferr('bbio')}`;
const hoursList=()=>`<div class="card list">${S.biz.hours.map((h,i)=>`<div class="it hrs"><span class="grow b">${DAY_NAMES[i]}</span>${h?`<span class="row hrt" dir="ltr"><input class="hr" type="time" data-hr="${i}:0" value="${esc(h[0])}" aria-label="פתיחה"><span>–</span><input class="hr" type="time" data-hr="${i}:1" value="${esc(h[1])}" aria-label="שעת סגירה"></span>`:'<span class="small">סגור</span>'}${sw(h,'hday:'+i)}</div>`).join('')}</div>${ferr('hours')}`;
const hoursFields=()=>`<h3 class="st">שעות פעילות ${sw(S.biz.hours,'hours')}</h3>${S.biz.hours?hoursList():'<p class="small" style="margin:0 0 12px">הפעילו כדי לבחור ימים ושעות. כך תופיעו גם ב"פתוח עכשיו".</p>'}`;
/* the business of whoever is signed in; without an account, the sample */
const myBiz=()=>S.user?S.user.business:SAMPLE_BIZ;
/* certificates and papers: supabase/migrations/013_papers.sql */
const PAPERS=[['registration','רישום העסק','תעודת עוסק, או תעודת התאגדות של חברה או עמותה.'],['licence','רישיון עסק','הרישיון מהעירייה או מהמועצה, עם אישורי הבטיחות שלו.'],['insurance','ביטוח','אישור ביטוח בתוקף שמכסה את המתאמנים.'],['nonprofit','אישור עמותה','אישור ניהול תקין או תעודת עמותה. בלי האישור לא נוכל לבטל את העמלה.']];
const papersOf=(b,kind)=>(b.certificates||[]).filter(c=>c.kind==kind);
const ownCerts=b=>papersOf(b,'coach').filter(c=>!c.member);
const certsOf=(b,m)=>papersOf(b,'coach').filter(c=>m.id&&c.member==m.id);
const papersFor=b=>PAPERS.filter(([k])=>k=='nonprofit'?b.nonprofit_claimed:(PF.PAPERS_OF[b.kind]||[]).includes(k));
const teamReady=b=>{const C=(b.team||[]).filter(isCoach);return C.every(m=>certsOf(b,m).length)&&(C.length>0||!['studio','group'].includes(b.kind))};
/* What must be there before a business can be sent. The database checks the same list (business_missing).
   `later` can be completed after sending, but the page goes public only with it. */
function sections(){
 const b=myBiz(),L=S.services||[],P=b.photos||[];
 const T=b.team||[],F=b.facts||{},me=b.private||{},size=F['team.size']||0,team=!S.user||teamReady(b)&&T.length>=size,needTeam=size>0||['studio','group'].includes(b.kind);
 return [
  {scr:'p-info',i:'store',name:'פרטי העסק',sub:'שם, תחומים, שפות ופרטי קשר',ok:!S.user||!!(b.phone&&b.kind&&(b.niches||[]).length&&b.langs.length&&me.email&&me.reg)},
  {scr:'p-where',i:'pin',name:'איפה מתאמנים',sub:'במקום, אונליין או גם וגם',ok:!S.user||!!(isOnline(b)?b.city:F[PF.MODE.id]&&b.address&&b.lat!=null)},
  {scr:'p-special',i:'star2',name:'מה מיוחד אצלכם',sub:'שאלות קצרות לפי התחום שלכם',ok:!S.user||(b.niches||[]).length>0&&answeredAll(b,specialQs(b))},
  {scr:'p-services',i:'coin',name:'אימונים ומחירים',sub:'אימון, כרטיסייה, קורס או ליווי',ok:!S.user||L.length>0&&(introOf(b)!=null||!needsIntroPrice(b))},
  {scr:'p-hours',i:'clock',name:'שעות פעילות',sub:'באילו ימים ושעות',ok:!S.user||!!(b.open_hours&&b.open_hours.some(Boolean))},
  {scr:'p-bio',i:'edit',name:'כמה מילים על העסק',sub:'מי אתם ולמי זה מתאים',ok:(b.bio||'').trim().length>=BIO_MIN},
  {scr:'p-photos',i:'cam',name:'תמונות',sub:`לפחות ${PHOTOS_MIN}, עד ${PHOTOS_MAX}`,ok:!S.user||P.length>=PHOTOS_MIN},
  ...(b.kind=='pt'?[{scr:'p-certs',i:'shield',name:'תעודות מאמן/ת',sub:'חובה. אתם מחליטים אם להציג',ok:!S.user||ownCerts(b).length>0}]:[]),
  {scr:'p-cover',i:'heart',name:'ביטוח וכללים',sub:'מי מבוטח, הצהרת בריאות והכללים שלכם',ok:!S.user||answeredAll(b,PF.COVER)},
  {scr:'p-papers',i:'doc',name:'מסמכי העסק',sub:'רישום, ביטוח ורישיון. רק Fitdar רואה',ok:!S.user||papersFor(b).every(([k])=>papersOf(b,k).length),later:true},
  {scr:'p-team',i:'users',name:'המאמנים והצוות',sub:'פרופיל ותעודה לכל מאמן/ת',ok:T.length?team:!needTeam,extra:!T.length&&!needTeam,later:true},
  {scr:'p-sign',i:'check',name:'אישורים וחתימה',sub:'מגינים עליכם, על המתאמנים ועלינו',ok:!S.user||!!me.signed}
 ];
}
const sectionRows=()=>`<div class="card list">${sections().map(x=>`<button class="it" data-go="${x.scr}" style="width:100%;text-align:start;min-height:60px">${ic(x.i)}<span class="col grow"><span class="b">${x.name}</span><span class="small">${x.sub}</span></span>${x.extra?'<span class="pill g">לא חובה</span>':x.ok?`<span class="done">${ic('check')}</span>`:x.later?'<span class="pill g">לפני הפרסום</span>':'<span class="pill bl">להשלים</span>'}${ic('chev')}</button>`).join('')}</div>`;
/* draft, returned, waiting or live */
const bizState=b=>b.published?'live':b.submitted_at?'waiting':b.review_note?'returned':'draft';
const previewBtn=()=>`<button class="btn ghost" style="margin-top:10px" data-go="p-preview">${ic('phone')}איך זה נראה באפליקציה</button>`;
const returnedNote=()=>S.user&&bizState(myBiz())=='returned'?`<div class="warn" style="margin:0 0 12px"><b>צריך לתקן לפני שמפרסמים:</b> <bdi style="white-space:pre-line">${esc(myBiz().review_note)}</bdi></div>`:'';
function sendPart(){
 const b=myBiz(),open=sections().filter(x=>!x.ok&&!x.extra),left=open.filter(x=>!x.later).length,st=bizState(b);
 if(!S.user||st=='live')return '';
 if(st=='waiting')return `<div class="card" style="margin-top:12px;background:var(--lime)"><div class="b" style="font-size:18px">ממתין לאישור של Fitdar</div><p style="margin:6px 0 0;font-size:15px">הצוות שלנו בודק את הפרטים ואולי יתקשר אליכם לוודא. עד האישור העמוד לא מופיע באפליקציה.</p><p style="margin:8px 0 0;font-size:14px"><span>נשלח בתאריך</span> <b>${longDate(b.submitted_at)}</b></p>${open.length?`<p style="margin:10px 0 0;font-size:14px"><span>העמוד יעלה אחרי שתשלימו:</span> <b>${open.map(x=>`<span>${x.name}</span>`).join(', ')}</b></p>`:''}</div>`;
 return `<button class="btn lime" style="margin-top:12px" data-act="bizsend" ${left||S.busy?'disabled':''}>${S.busy=='send'?'שולחים…':'שליחה לאישור'}</button>
 <p class="note" style="margin:8px 0 0;text-align:center">${left?left==1?'נשאר עוד דבר אחד להשלים, ואז אפשר לשלוח.':`נשארו עוד ${left} דברים להשלים, ואז אפשר לשלוח.`:open.length?'אפשר לשלוח עכשיו. את מה שסומן "לפני הפרסום" משלימים אחר כך, והעמוד יעלה כשהכול יהיה.':'הכול מוכן. אחרי השליחה הצוות שלנו בודק ומאשר, בדרך כלל תוך יום עבודה.'}</p>`;
}
/* the one button that closes the business to new customers, and opens it again */
const pauseCard=b=>b.paused?`<div class="card" style="margin-bottom:14px;background:var(--ink);color:#fff"><div class="row"><span class="tile t-l" style="width:48px;height:48px;border-radius:14px;color:var(--ink)">${ic('lock')}</span><span class="col grow"><span class="b" style="font-size:18px">ההרשמה סגורה</span><span style="font-size:14px">מתאמנים רואים שאתם לא מקבלים לקוחות כרגע, ואי אפשר להזמין.</span></span></div><button class="btn lime" style="margin-top:14px" data-act="reopen:${b.id}" ${S.busy?'disabled':''}>${S.busy=='pause'?'רגע…':'פתיחת ההרשמה מחדש'}</button></div>`
 :`<div class="card" style="margin-bottom:14px"><div class="row"><span class="tile t-l" style="width:48px;height:48px;border-radius:14px">${ic('check')}</span><span class="col grow"><span class="b" style="font-size:18px">ההרשמה פתוחה</span><span class="small">מתאמנים יכולים להזמין אצלכם.</span></span></div><button class="btn ghost" style="margin-top:14px;background:var(--paper)" data-act="pause:${b.id}" ${S.busy?'disabled':''}>${ic('lock')}${S.busy=='pause'?'רגע…':'סגירת ההרשמה'}</button></div>`;
const pauseSheet=id=>sheet('לסגור את ההרשמה?',`<p style="margin:0 0 6px">מתאים כשאתם מלאים, בחופשה, או כשמשהו התקלקל.</p><div class="list" style="margin-bottom:14px">${[['lock','מתאמנים יראו שאתם סגורים','הכיתוב יהיה "לא מקבלים לקוחות כרגע", ואי אפשר יהיה להזמין.'],['cal','הזמנות שכבר אישרתם נשארות','בקשות שכבר מחכות עדיין צריכות תשובה.'],['check','פותחים מחדש בלחיצה אחת','ההרשמה נשארת סגורה עד שתפתחו אותה.']].map(([i,a,t])=>`<div class="it">${ic(i)}<span class="col grow"><span class="b">${a}</span><span class="small">${t}</span></span></div>`).join('')}</div>
 <button class="btn" data-act="pauseok:${id}">סגירת ההרשמה</button><button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="close">להשאיר פתוח</button>`);
function setPaused(id,paused){
 S.sheet='';if(S.busy)return;
 if(!S.user){SAMPLE_BIZ.paused=paused;return toast(PAUSED_SAID(paused))}
 S.busy='pause';render();native({type:'business:pause',id,paused});
}
const PAUSED_SAID=on=>on?'ההרשמה נסגרה':'ההרשמה פתוחה שוב';
const saleSum=(L,k)=>L.reduce((n,x)=>n+x[k],0);
const thisMonth=()=>(S.sales||[]).filter(x=>x.sold_on.startsWith(ymd(new Date()).slice(0,7)));
const freeCard=b=>b.nonprofit?'':!b.free_until?`<div class="card row" style="margin-bottom:12px;background:var(--lime)">${ic('heart')}<span class="col grow"><span class="b">3 החודשים הראשונים חינם</span><span style="font-size:14px">בלי עמלה. הסכום המלא נשאר אצלכם, מהיום שהעמוד עולה.</span></span></div>`:freeNow()?`<div class="card row" style="margin-bottom:12px;background:var(--lime)">${ic('heart')}<span class="col grow"><span class="b"><span>בלי עמלה עד</span> ${longDate(b.free_until)}</span><span style="font-size:14px">הסכום המלא נשאר אצלכם.</span></span></div>`:'';
const partnerHome=()=>{const b=S.user.business,all=sections(),ok=all.filter(x=>x.ok).length,st=bizState(b),M=thisMonth();return `
 <h2 class="t"><span>שלום,</span> <bdi>${esc(S.user.first)||bizName()}</bdi></h2><p class="sub"><bdi>${bizName()}</bdi> · ${statePill(b)}</p>${returnedNote()}${st=='live'?pauseCard(b):''}
 ${bookingsPart('p',st=='live'?alertsCard()+(b.phone?'':`<div class="card"><div class="b">חסר מספר טלפון</div><p class="small" style="margin:4px 0 12px">מי שמזמין אצלכם צריך דרך להתקשר אליכם.</p><button class="btn sm" data-go="p-info">הוספת טלפון</button></div>`):'')}${st=='live'&&(S.book.p||[]).length?'<h3 class="st">החודש</h3>':'<div style="height:10px"></div>'}
 ${st=='live'?`<div class="kpis">${[['מכירות החודש',paid(saleSum(M,'amount_agorot'))],['רכישות החודש',M.length],['דירוג',b.reviews_count?b.rating.toFixed(1):'–'],['ביקורות',b.reviews_count]].map(([a,v],i)=>`<div class="kpi ${i?'':'hl'}"><span class="small" ${i?'':'style="color:var(--ink)"'}>${a}</span><div class="v">${v}</div></div>`).join('')}</div>`
 :`<div class="card"><div class="row"><span class="b grow">העמוד שלכם</span><span class="b">${ok}/${all.length}</span></div><div class="bar" style="margin-top:10px"><i style="width:${ok/all.length*100}%"></i></div></div>`}
 ${st=='waiting'?sendPart():''}
 ${st=='live'?'<h3 class="st">העמוד שלכם</h3>':'<div style="height:10px"></div>'}${freeCard(b)}${sectionRows()}${previewBtn()}
 ${st=='waiting'?'':sendPart()}
 <p class="note" style="margin-top:14px">כל הזמנה מחכה לאישור שלכם. לשיעור עונים תוך 20 דקות, ואחרי 30 דקות ההזמנה מתבטלת לבד. לאימון אישי ולליווי יש 24 שעות. הלקוח משלם ישירות לכם, עד שהתשלום באפליקציה ייפתח.</p>`};
const emptyCard=(a,b)=>`<div class="card"><div class="b">${a}</div><p class="small" style="margin:4px 0 0">${b}</p></div>`;
V['p-home']=()=>{const top=`<div class="top"><img class="wm" src="fitdar-wordmark-black.svg" alt="Fitdar"><div class="acts"><span class="pill bl" style="align-self:center">שותף</span><button class="ib" aria-label="התראות" data-act="notif">${ic('bell')}${unread()?'<span class="dot"></span>':''}</button></div></div>`;
 if(S.user)return `<div class="screen"><div class="body">${top}${partnerHome()}</div>${pTabs('p-home')}</div>${S.sheet}`;
 const D={m:[6840,14,52,0,'+18%'],l:[5790,11,44,0,'+9%'],q:[17920,37,139,0,'+24%']}[S.period];const bars=[3.1,3.9,4.4,5.2,5.8,6.8];return `<div class="screen"><div class="body">
 ${top}
 <h2 class="t"><span>שלום,</span> <bdi>רונית</bdi></h2><p class="sub"><bdi>${bizName()}</bdi> · ${ver}</p>
 ${pauseCard(SAMPLE_BIZ)}${bookingsPart('p')}<div style="height:14px"></div>
 <div class="duo"><div>
 <div class="seg">${[['m','החודש'],['l','חודש שעבר'],['q','רבעון']].map(([k,l])=>`<button class="${S.period==k?'on':''}" data-act="period:${k}">${l}</button>`).join('')}</div>
 <div class="kpis" style="margin-top:12px"><div class="kpi hl"><span class="small" style="color:var(--ink)">הכנסות מלקוחות Fitdar</span><div class="v">${nis(D[0])}</div><span class="d" style="color:var(--ink)">${D[4]} מהתקופה הקודמת</span></div><div class="kpi"><span class="small">לקוחות חדשים</span><div class="v">${D[1]}</div><span class="d">+3</span></div><div class="kpi"><span class="small">כניסות</span><div class="v">${D[2]}</div><span class="d">+8</span></div><div class="kpi"><span class="small">עמלה לתשלום</span><div class="v">₪0</div><span class="small">3 החודשים הראשונים חינם</span></div></div>
 <h3 class="st">הכנסות לפי חודש <span class="small">באלפי ₪</span></h3>
 <div class="card"><div class="chart">${bars.map((v,i)=>`<div><b style="height:${v/7*100}%" class="${i==5?'':'l'}"></b><span>${['יולי','אוג׳','ספט׳','אוק׳','נוב׳','דצמ׳'][i]}</span></div>`).join('')}</div></div>
 </div><div>
 <h3 class="st">היום בסטודיו <button data-go="p-scan">אישור הגעה</button></h3>
 <div class="card list">${[['נל','נועה לוי','07:00 · פילאטיס מכשירים','אימון ראשון',0],['יב','יעל ברק','08:15 · פילאטיס מכשירים','נכנסה',1],['אח','אמל חורי','06:00 · שיעור פרטי','לא נסרק',2]].map(([a,b,c,d,ok])=>`<div class="it"><span class="av s ${ok==1?'':'b'}">${a}</span><span class="col grow"><span class="b">${b}</span><span class="small">${c}</span></span>${ok==1?`<span class="pill">${ic('check')}${d}</span>`:ok==2?(S.noshow?`<span class="pill g">חויב: לא הגיע</span>`:`<button class="btn sm ghost" style="background:var(--paper);font-size:13px" data-act="noshow">סימון: לא הגיע</button>`):`<span class="pill bl">${d}</span>`}</div>`).join('')}</div>
 <div class="card row" style="margin-top:12px"><svg class="ring" viewBox="0 0 84 84" role="img" aria-label="ציון שותף 86"><circle cx="42" cy="42" r="34" fill="none" stroke="#EEF2FF" stroke-width="10"/><circle cx="42" cy="42" r="34" fill="none" stroke="#2B5CFF" stroke-width="10" stroke-dasharray="184 214" stroke-linecap="round" transform="rotate(-90 42 42)"/><text x="42" y="49" text-anchor="middle" font-weight="900" font-size="22" fill="#14161B">86</text></svg><span class="col grow"><span class="b">ציון שותף</span><span class="small">מעל 70 = שותף מאומת. מופיעים ראשונים בחיפוש.</span></span></div>
 <button class="card row" data-go="p-listing" style="width:100%;margin-top:10px;text-align:start"><span class="col grow"><span class="b">העמוד שלכם מלא ב-80%</span><span class="small">הוסיפו 2 תמונות ושעות פעילות</span><span class="bar l" style="margin-top:8px"><i style="width:80%"></i></span></span>${ic('chev')}</button>
 </div></div>
</div>${pTabs('p-home')}</div>`};

const CUST=[['נל','נועה לוי','חדשה','לקוחה חדשה · 21.12',1,80,'new','4.9'],['יב','יעל ברק','פעילה','מאז 2.11 · 9 כניסות',9,690,'act','5.0'],['אח','אמל חורי','פעילה','מאז 14.11 · 5 כניסות',5,349,'act','4.2 · אי-הגעה אחת'],['דמ','דניאל מור','חדש','לקוח חדש · 18.12',1,80,'new','חדש'],['סע','סמאח עודה','לא חזרה','כניסה אחרונה 20.11',2,160,'gone','4.7'],['רג','רועי גבאי','פעיל','מאז 30.10 · 11 כניסות',11,890,'act','4.8']];
V['p-customers']=()=>{if(S.user){const L=(S.book.p||[]).filter(b=>b.status=='approved').sort(byStart).reverse();return `<div class="screen"><div class="body"><div class="top"><h2 class="t" style="margin:0">לקוחות מ-Fitdar</h2><span class="pill">${L.length}</span></div>${L.map(b=>comingRow(b,'p')).join('')||bookState('p','עוד אין לקוחות','מי שיזמין אצלכם דרך Fitdar יופיע כאן.')}</div>${pTabs('p-customers')}</div>${S.sheet}`}
 const L=CUST.filter(c=>S.cust=='all'||c[6]==S.cust);return `<div class="screen"><div class="body">
 <div class="top"><h2 class="t" style="margin:0">לקוחות מ-Fitdar</h2><span class="pill">14 החודש</span></div>
 <div class="field" style="margin-bottom:10px;position:relative"><input aria-label="חיפוש לקוח" placeholder="חיפוש לפי שם או קוד" style="border:0;padding-inline-start:46px"><span style="position:absolute;inset-inline-start:14px;top:15px;color:var(--mute)">${ic('search')}</span></div>
 <div class="chips">${[['all','הכול'],['new','חדשים'],['act','פעילים'],['gone','לא חזרו']].map(([k,l])=>`<button class="chip ${S.cust==k?'on':''}" data-act="cust:${k}">${l} <span style="opacity:.6">${k=='all'?CUST.length:CUST.filter(c=>c[6]==k).length}</span></button>`).join('')}</div>
 <div class="card list" style="margin-top:12px">${L.map(c=>`<div class="it"><span class="av s ${c[6]=='new'?'':c[6]=='gone'?'k':'b'}">${c[0]}</span><span class="col grow"><span class="b">${c[1]}</span><span class="small">${c[3]}</span><span class="star" style="font-size:12.5px">${starSvg}${c[7]}</span></span><span class="col" style="align-items:flex-end"><span class="b">${nis(c[5])}</span><span class="small">${c[4]} כניסות</span></span></div>`).join('')}</div>
 ${S.cust=='gone'?'':`<div class="card row" style="margin-top:12px;background:var(--lime)"><span class="tile t-k" style="width:44px;height:44px;border-radius:12px">${ic('msg')}</span><span class="col grow"><span class="b">3 לקוחות לא חזרו חודש</span><span style="font-size:14px">שלחו להם הטבה לחזרה דרך האפליקציה</span></span><button class="btn sm" style="background:var(--ink)" data-act="cust:gone">לשלוח</button></div>`}
 <p class="note" style="margin-top:12px">פרטי הקשר נשארים באפליקציה. הודעות ללקוחות נשלחות דרך הצ׳אט של Fitdar.</p>
</div>${pTabs('p-customers')}</div>`};

V['p-scan']=()=>{const L=S.book.p||[],got=S.got&&L.find(b=>b.id==S.got),soon=L.filter(b=>once(b)&&codeOpen(b)).sort(byStart);return `<div class="screen"><div class="body">${back('p-home','אישור הגעה')}
 ${got?`<div class="card" style="background:var(--lime);margin-bottom:12px"><div class="row" style="gap:8px;margin-bottom:10px">${ic('check')}<span class="b" style="font-size:20px">ההגעה אושרה</span></div><div class="row">${customerRow(got,'p',44)}</div>${once(got)?'':`<p class="b" style="margin:8px 0 0">${visitCount(got)}</p>`}</div>`:''}
 <div class="card"><p style="margin:0 0 12px">${WEB?'הסריקה נעשית באפליקציה באייפון. כאן מקלידים את 6 הספרות שמתחת לברקוד של הלקוח.':'הלקוח מראה ברקוד בטלפון, ואתם סורקים אותו.'}</p>${codeForm()}</div>
 ${soon.length?`<h3 class="st">מחכים לקוד <span class="small">${soon.length}</span></h3>${soon.slice(0,20).map(b=>`<div class="card"><div class="row">${customerRow(b,'p',44)}</div></div>`).join('')}`:''}
 <h3 class="st">איך זה עובד?</h3>${infoList([['qr','פנים אל פנים','סורקים ברקוד בכל כניסה. רק הלקוח רואה אותו, וכך שני הצדדים בטוחים.'],['msg','אונליין','אחרי כל מפגש הלקוח אומר או שולח לכם 6 ספרות. אין מה לסרוק.'],['globe','ליווי אונליין','בנוסף לקוד, מאשרים כל חודש בכפתור בלוח הבקרה.']])}
</div>${pTabs('')}</div>${S.sheet}`};

/* what one business sells, with buttons to change it: the partner's own page and our staff's */
/* one price per coach, for the call that comes before the first one-on-one training */
const needsIntroPrice=b=>(S.services||[]).some(l=>oneOnOne({live:true,biz:b},l));
const introCard=()=>{const b=picsBiz();if(!b)return '';const n=introOf(b),must=b.kind=='pt'||needsIntroPrice(b);S.f.intro??=n==null?'':String(n/100);
 return `<div class="card" style="${must&&n==null?'border:2px solid var(--blue);':''}margin-bottom:14px"><div class="row" style="gap:8px">${ic('call')}<span class="b grow">שיחת היכרות</span>${n!=null?`<span class="pill">${introPaid(n)}</span>`:must?'<span class="pill bl">חובה</span>':'<span class="pill g">רק לאימון אישי</span>'}</div>
 <p class="small" style="margin:6px 0 12px">לפני האימון האישי הראשון, כל לקוח מדבר אתכם פעם אחת. אתם קובעים כמה השיחה עולה, והלקוח רואה את המחיר לפני שהוא שולח בקשה.</p>
 ${field('intro','מחיר השיחה, ₪ (0 אם היא בחינם)','inputmode="decimal"',1)}<button class="btn sm" data-act="introsave" ${S.busy?'disabled':''}>${S.busy=='facts'?'שומרים…':'שמירת המחיר'}</button></div>`};
function saveIntro(){
 const t=val('intro').replace(',','.'),n=/^\d+(\.\d{1,2})?$/.test(t)?+t:NaN;
 if(!check({intro:n>=0&&n<=10000?'':'כתבו מחיר בין 0 ל-10,000'}))return;
 if(!S.user)return toast('זו תצוגה לדוגמה. נרשמים כדי לשמור',true);
 const b=picsBiz(),facts={...b.facts,'intro.price':n};if(S.biz.facts)S.biz.facts['intro.price']=n;
 S.busy='facts';S.stay=true;render();native({type:'business:facts',id:b.id,facts:{facts}});
}
const servicesPart=()=>`${introCard()}<h3 class="st">אימונים ומחירים <button data-act="svc:new" aria-label="שירות חדש" style="min-width:44px;min-height:44px">${ic('plus')}</button></h3>
 ${S.services===undefined?'<p class="sub">טוענים…</p>':S.services===null?'<div class="card"><div class="b">לא הצלחנו לטעון את השירותים</div><button class="btn sm" style="margin-top:12px" data-act="svcload">לנסות שוב</button></div>':S.services.map(x=>`<div class="card row">${x.photo?`<img class="tile" src="${esc(x.photo)}" alt="">`:`<button class="tile slotph" style="aspect-ratio:auto" data-act="svc:${x.id}" aria-label="הוספת תמונה">${ic('cam')}</button>`}<span class="col grow"><span class="b">${esc(x.name)}</span><span class="small">${svcLine(x).map(t=>`<span>${t}</span>`).join(' · ')}</span>${x.times&&x.times.length?`<span class="small">${timesText(x).map(t=>`<span>${t}</span>`).join(' · ')}</span>`:''}<span class="b" style="margin-top:2px"><span>${paid(x.price_agorot)}</span> <span class="small">${priceFor(x)}</span></span>${x.about?'':`<button class="small b" style="color:var(--blue);align-self:flex-start;min-height:44px" data-act="svc:${x.id}">להוסיף תיאור ומה כלול</button>`}</span><button class="ib" style="background:var(--paper);flex:none" data-act="svc:${x.id}" aria-label="עריכה">${ic('edit')}</button></div>`).join('')||'<div class="card"><div class="b">מה אתם מציעים?</div><p class="small" style="margin:4px 0 12px">אימון בודד, כרטיסייה, קורס שלם או ליווי אונליין.</p><button class="btn sm" data-act="svc:new">הוספת שירות</button></div>'}`;
V['p-listing']=()=>`<div class="screen"><div class="body">${back('p-profile','העסק שלי')}
 ${returnedNote()}${sectionRows()}${previewBtn()}${sendPart()}
</div></div>${S.sheet}`;
const saveBtn=()=>`<button class="btn" style="margin-top:14px" data-act="bizok" ${S.busy?'disabled':''}>${S.busy=='biz'?'שומרים…':'שמירה'}</button>`;
const section=(title,sub,body)=>`<div class="screen"><div class="body">${back('p-listing',title)}<p class="sub">${sub}</p>${body}</div></div>${S.sheet}`;
/* the same choice as in the business details, one tap from the profile */
V['p-langs']=()=>`<div class="screen"><div class="body">${back('p-profile','שפות השירות')}<div style="height:14px"></div>${langFields()}${saveBtn()}</div></div>${S.sheet}`;
V['p-info']=()=>section('פרטי העסק','מה שמתאמנים רואים ראשון.',nameFields()+privateFields()+langFields()+saveBtn());
const factsBtn=()=>`<button class="btn" style="margin-top:14px" data-act="factsok" ${S.busy?'disabled':''}>${S.busy=='facts'?'שומרים…':'שמירה'}</button>`;
V['p-special']=()=>section('מה מיוחד אצלכם','כך מתאמנים יודעים שזה בדיוק בשבילם. השאלות מותאמות לתחום שלכם.',S.biz.niches.length?`${setsOf(S.biz).map(x=>`<h3 class="st">${say(PF.SET_NAMES[x])}</h3>${PF.questions(x,S.biz.facts).map(ask1).join('')}`).join('')}${S.biz.kind=='pt'?'':amenChips()}${factsBtn()}`:`${emptyCard('קודם בוחרים תחום','השאלות כאן תלויות במה שאתם מאמנים.')}<button class="btn" style="margin-top:12px" data-go="p-info">בחירת תחום</button>`);
V['p-cover']=()=>section('ביטוח וכללים','מתאמנים רואים אם הם מבוטחים אצלכם, ומה חשוב לכם.',`${PF.COVER.map(ask1).join('')}<div class="field"><label for="f-brules">הכללים שלכם (לא חובה)</label><textarea id="f-brules" data-f="brules" maxlength="1500" dir="auto" style="min-height:120px" placeholder="למשל: מגיעים 10 דקות לפני, נעליים נקיות, בלי טלפונים באימון"></textarea></div><p class="note" style="margin:0 0 4px">על הזמנות דרך Fitdar חלים כללי הביטול של Fitdar.</p>${factsBtn()}`);
V['p-sign']=()=>{const b=myBiz()||{},was=(b.private||{}).signed,list=PF.DECLARATIONS;return section('אישורים וחתימה','אלה מגינים עליכם, על המתאמנים ועלינו.',was?`<div class="card" style="background:var(--lime)"><div class="b">חתום</div><p style="margin:4px 0 0;font-size:15px"><bdi>${esc(was.name)}</bdi>, ${longDate(was.at)}</p></div><div class="card list" style="margin-top:12px">${list.map(x=>`<div class="it" style="align-items:flex-start">${ic('check')}<span class="grow">${say(x.t)}</span></div>`).join('')}</div>`
 :`<div class="card">${list.map(x=>agree('d_'+x.id,say(x.t))).join('')}</div><div style="height:14px"></div>${field('dname','חתימה: השם המלא שלכם','maxlength="120" autocomplete="name" dir="auto"')}<p class="note" style="margin:-4px 0 0">השם והמועד נשמרים כחתימה.</p><button class="btn" style="margin-top:14px" data-act="signok" ${S.busy?'disabled':''}>${S.busy=='facts'?'שומרים…':'אישור וחתימה'}</button>`)};
V['p-where']=()=>section('איפה מתאמנים','הכתובת מופיעה בעמוד ובמפה. מי שמאמן רק אונליין לא צריך כתובת.',placeFields()+saveBtn());
V['p-hours']=()=>section('שעות פעילות','מתי אפשר לבוא להתאמן.',hoursFields()+saveBtn());
V['p-bio']=()=>section('על העסק','שתיים או שלוש שורות מספיקות.',bioFields()+saveBtn());
V['p-services']=()=>section('אימונים ומחירים','לכל שירות אפשר להוסיף תמונה ולבחור אם הוא פנים אל פנים או אונליין.',servicesPart());
/* photos and certificates are saved the moment they are picked */
const photosPart=b=>{const P=b.photos||[];return `<div class="photos">${P.map((u,i)=>`<button class="slotph full" data-act="photo:${i}" aria-label="תמונה ${i+1}"><img src="${esc(u)}" alt="">${i?'':'<span class="pill w">ראשית</span>'}</button>`).join('')}${P.length<PHOTOS_MAX?Array.from({length:PHOTOS_MAX-P.length},(_,i)=>`<label class="slotph">${S.busy=='photos'&&!i?'<span>מעלים…</span>':ic(i?'cam':'plus')}<input type="file" accept="image/*" multiple data-pic="photos" aria-label="הוספת תמונה" ${S.busy?'disabled':''}></label>`).join(''):''}</div>`};
/* One uploaded file. Only a coach's certificate can be shown to trainees. */
const paperCard=(c,b)=>`<div class="card"><div class="row"><button data-act="seecert:${c.id}" class="certpic" aria-label="הצגת המסמך">${ic(c.kind=='coach'?'shield':'doc')}</button><span class="col grow" style="min-width:0"><bdi class="b" style="overflow-wrap:anywhere">${paperName(c)}</bdi>${c.verified_at?`<span class="verified">${ic('shield')}נבדקה על ידי Fitdar</span>`:'<span class="small">ממתינה לבדיקה</span>'}${!c.verified_at&&S.scr=='s-edit'&&b.published?`<button class="btn sm lime" style="align-self:flex-start;margin-top:6px" data-act="certok:${c.id}" ${S.busy?'disabled':''}>אישור המסמך</button>`:''}</span><button class="small b" style="color:#B3261E;min-height:44px" data-act="certoff:${c.id}" ${S.busy?'disabled':''}>הסרה</button></div>${c.kind=='coach'?`<div class="row" style="border-top:1px solid var(--line);margin-top:12px;padding-top:12px"><span class="col grow"><span class="b" style="font-size:15px">להציג למתאמנים</span><span class="small">${c.shown?'מתאמנים יכולים לפתוח את התעודה.':'רק Fitdar רואה את התעודה.'}</span></span>${sw(c.shown,'certshow:'+c.id)}</div>`:''}</div>`;
const paperName=c=>{const p=PAPERS.find(([k])=>k==c.kind);return p?p[1]:esc(c.name)};
const fileBtn=(pic,label,ghost)=>`<label class="btn filebtn ${ghost?'ghost':''} ${S.busy?'off':''}">${ic('cam')}${S.busy=='cert'&&S.upl==pic?'מעלים…':label}<input type="file" accept="image/*,application/pdf" data-pic="${pic}" aria-label="${label}" ${S.busy?'disabled':''}></label>`;
const PICK_FILE='צילום או בחירת קובץ';
const showChoice=on=>`<div class="row" style="margin:0 0 14px"><span class="col grow"><span class="b" style="font-size:15px">להציג למתאמנים</span><span class="small">${on?'מתאמנים יכולים לפתוח את התעודה.':'רק Fitdar רואה את התעודה.'}</span></span>${sw(on,'cshow')}</div>${on?'<p class="warn" style="margin:0 0 14px">לפני הצילום הסתירו מספר תעודת זהות וכתובת.</p>':''}`;
const certsPart=b=>`${ownCerts(b).map(c=>paperCard(c,b)).join('')}
 <div class="card" style="margin-top:10px">${field('cname','שם התעודה','maxlength="120" dir="auto" placeholder="למשל: מדריך חדר כושר, מכון וינגייט"')}${showChoice(S.cshow)}${fileBtn('cert',PICK_FILE)}</div>`;
const papersPart=b=>`${papersFor(b).map(([k,name,sub])=>{const L=papersOf(b,k);return `<h3 class="st">${name} ${L.length?`<span class="done">${ic('check')}</span>`:'<span class="pill bl">להשלים</span>'}</h3><p class="small" style="margin:0 0 10px">${sub}</p>${L.map(c=>paperCard(c,b)).join('')}${fileBtn('paper-'+k,L.length?'הוספת קובץ':PICK_FILE,L.length)}`}).join('')}
 <h3 class="st">אישור נוסף <span class="pill g">לא חובה</span></h3><p class="small" style="margin:0 0 10px">למשל אישור כיבוי אש, או אישור של משרד הבריאות לבריכה.</p>${papersOf(b,'other').map(c=>paperCard(c,b)).join('')}<div class="card">${field('oname','שם האישור','maxlength="120" dir="auto"')}${fileBtn('paper-other',PICK_FILE,1)}</div>`;
const memberState=(b,m)=>!isCoach(m)?'':m.checked?`<span class="verified" style="margin-top:6px">${ic('shield')}התעודה נבדקה</span>`:certsOf(b,m).length?'<span class="small" style="margin-top:6px">התעודה ממתינה לבדיקה. עד אז הפרופיל לא מופיע.</span>':'<span class="small b" style="color:#B3261E;margin-top:6px">חסרה תעודה</span>';
const teamPart=b=>{const L=b.team||[],size=(b.facts||{})['team.size']||0,own=S.scr=='p-team';return `${own?`<div class="card" style="margin-bottom:12px;text-align:center"><div class="b" style="margin-bottom:8px">כמה אנשים בצוות, כולל אתכם?</div>${teamCount()}</div>`:''}${L.map((m,i)=>`<div class="card row" style="align-items:flex-start">${memberFace(m,64)}<span class="col grow" style="min-width:0">${memberText(m)}${S.user?memberState(b,m):''}</span><button class="ib" style="background:var(--paper);flex:none" data-act="member:${i}" aria-label="עריכה">${ic('edit')}</button></div>${S.scr=='s-edit'?certsOf(b,m).map(c=>paperCard(c,b)).join(''):''}`).join('')||size&&own?'':emptyCard('מי מאמן אצלכם?','לכל מאמן/ת פרופיל משלו: תמונה, שם, תפקיד ותעודת הסמכה.')}
 ${own?Array.from({length:Math.max(0,size-L.length)},(_,i)=>`<button class="card row" style="width:100%;text-align:start" data-act="member:new"><span class="av b" style="width:52px;height:52px">${ic('plus')}</span><span class="col grow"><span class="b">${i+L.length?`פרופיל ${i+L.length+1}`:'הפרופיל שלכם'}</span><span class="small">ללחוץ ולמלא</span></span>${ic('chev')}</button>`).join(''):''}
 ${L.length<TEAM_MAX?`<button class="btn" style="margin-top:12px" data-act="member:new">${ic('plus')}הוספה לצוות</button>`:''}`};
V['p-team']=()=>section('המאמנים והצוות','כל מאמן/ת עם פרופיל ותעודה. אתם מחליטים אם מתאמנים יראו את התעודה.',teamPart(myBiz()));
V['p-papers']=()=>section('מסמכי העסק','כך אנחנו מוודאים שהעסק אמיתי ומבוטח. רק Fitdar רואה אותם, המתאמנים לא.',papersPart(myBiz()));
V['p-photos']=()=>section('תמונות',`עד ${PHOTOS_MAX} תמונות כלליות של המקום, הציוד והאימונים. צריך לפחות ${PHOTOS_MIN}.`,`${photosPart(myBiz())}<p class="note" style="margin-top:12px">התמונה הראשונה היא זו שמופיעה בחיפוש. לוחצים על תמונה כדי להחליף סדר או להסיר. תמונות של שירות מוסיפים בתוך השירות.</p>`);
V['p-certs']=()=>section('תעודות מאמן/ת','בלי תעודת הסמכה אי אפשר לפרסם את העמוד. אתם מחליטים אם מתאמנים יראו אותה.',certsPart(myBiz()));
V['p-preview']=()=>livePlace(placeRowOf({...myBiz(),listings:S.services||[]}));
/* everything about the account in one place */
const setRow=([i,a,act,sub])=>`<button class="it" style="width:100%;text-align:start;min-height:56px" ${/^[ps]-/.test(act)?`data-go="${act}"`:`data-act="${act}"`}>${ic(i)}<span class="grow b">${a}</span>${sub?`<span class="small">${sub}</span>`:''}${ic('chev')}</button>`;
const bizLogo=(b,size)=>b.logo?`<img class="logo" src="${esc(b.logo)}" alt="" style="width:${size}px;height:${size}px">`:`<span class="logo" style="width:${size}px;height:${size}px;font-size:${size*.4}px">${b.id?esc([...b.name.trim()][0]||''):ic('store')}</span>`;
const STATE={live:['מופיע באפליקציה',''],waiting:['ממתין לאישור','bl'],returned:['צריך תיקון','g'],draft:['עוד לא נשלח','g']};
const statePill=b=>{if(b.published&&b.paused)return `<span class="pill off">${ic('lock')}ההרשמה סגורה</span>`;const [t,c]=STATE[bizState(b)];return `<span class="pill ${c}">${t}</span>`};
/* the partner's profile: who they are, then everything they can change */
V['p-profile']=()=>{const b=myBiz(),all=b?sections():[],ok=all.filter(x=>x.ok).length;return `<div class="screen"><div class="body">
 <div class="top"><h2 class="t" style="margin:0">פרופיל</h2></div>
 <div class="duo"><div>
 ${b?`<div class="card bizhead"><label class="logopick ${S.busy=='logo'?'off':''}">${bizLogo(b,84)}<i>${ic('cam')}</i><input type="file" accept="image/*" data-pic="logo" aria-label="${b.logo?'החלפת הלוגו':'הוספת לוגו'}" ${S.busy?'disabled':''}></label>
 <bdi class="b" style="font-size:22px">${esc(b.name)}</bdi><span class="small">${spans([sportsText(b),townName(b.city)])}</span>${S.user?statePill(b):''}${b.logo?'':'<span class="small b" style="color:var(--blue)">לחצו על העיגול כדי להוסיף לוגו</span>'}</div>
 <button class="card row" data-go="p-listing" style="width:100%;margin-top:10px;text-align:start"><span class="tile t-l" style="width:48px;height:48px;border-radius:14px">${ic('store')}</span><span class="col grow"><span class="b" style="font-size:18px">העסק שלי</span><span class="small">שעות, על העסק, תמונות ומחירים</span></span>${S.user&&S.services&&ok<all.length?`<span class="pill bl">${ok}/${all.length}</span>`:''}${ic('chev')}</button>
 <button class="card row" data-go="p-langs" style="width:100%;margin-top:10px;text-align:start"><span class="tile t-l" style="width:48px;height:48px;border-radius:14px">${ic('globe')}</span><span class="col grow"><span class="b" style="font-size:18px">השפות שבהן אתם נותנים שירות</span><span class="small"><bdi>${langNames(b.langs)||'עוד לא בחרתם'}</bdi></span></span>${ic('chev')}</button>`:''}
 </div><div>
 ${[['החשבון שלי',[['user','פרטי בעל/ת העסק','pdetails'],['bell','התראות','notif',S.news.on?'פועלות':''],['globe','שפת האפליקציה','uis',langNames([S.ui])],...(S.user&&S.user.staff?[['users','ניהול עסקים','s-list']]:[])]],
 ['פרטיות ותנאים',[['lock','מדיניות הפרטיות','legal:privacy'],['list','תנאי השותפים','legal:partner-terms']]],['עזרה',[['msg','יצירת קשר עם Fitdar','contact']]]].map(([t,rows])=>`<h3 class="st">${t}</h3><div class="card list" style="padding:4px 16px">${rows.map(setRow).join('')}</div>`).join('')}
 ${S.user?`<p class="note" style="margin:16px 0 8px;text-align:center"><span>מחוברים בתור</span> <bdi>${esc(S.user.email||S.user.phone)}</bdi></p>
 <button class="btn ghost" data-act="logout">${ic('out')}יציאה</button>
 <button class="small b" style="display:block;margin:10px auto 0;color:#B3261E;min-height:44px" data-act="del:p">מחיקת חשבון השותף</button>`:'<button class="btn" style="margin-top:18px" data-go="p-auth">הרשמה או כניסה</button>'}
 </div></div>
</div>${pTabs('p-profile')}</div>${S.sheet}`};


/* ---------- Fitdar staff: every business in one list; a new one is public at once ---------- */
V['s-list']=()=>{const L=S.places||[],wait=L.filter(b=>!b.published&&b.submitted_at),draft=L.filter(b=>!b.published&&!b.submitted_at),live=L.filter(b=>b.published),row=b=>`<div class="card row">${thumb(placeRowOf(b),52)}<span class="col grow"><span class="b">${esc(b.name)}</span><span class="small">${spans([sportsText(b),townName(b.city)])}</span>${b.lat==null?'<span class="small" style="color:#B3261E">בלי מיקום, לא במפה</span>':''}${!b.published&&b.submitted_at?`<button class="btn sm lime" style="margin-top:8px;align-self:flex-start" data-act="editbiz:${b.id}">בדיקה ואישור</button>`:''}</span><button class="ib" style="background:var(--paper)" data-act="editbiz:${b.id}" aria-label="עריכה">${ic('edit')}</button></div>`;return `<div class="screen"><div class="body">${back('p-profile','ניהול עסקים')}
 <button class="btn" data-act="editbiz:new">${ic('plus')}הוספת עסק</button><p class="note" style="margin:10px 0 0">עסק שמוסיפים מכאן מופיע מיד בחיפוש ובמפה.</p>
 <button class="btn ghost" style="margin-top:12px" data-act="newswrite">${ic('bell')}שליחת חדשות או מבצע</button>
 <div style="height:12px"></div>${bookingsPart('s',alertsCard())}
 ${wait.length?`<h3 class="st">ממתינים לאישור <span class="small">${wait.length}</span></h3>${wait.map(row).join('')}`:''}
 <h3 class="st">מופיעים באפליקציה <span class="small">${live.length}</span></h3>${live.map(row).join('')||placesState()}
 ${draft.length?`<h3 class="st">עוד לא נשלחו <span class="small">${draft.length}</span></h3>${draft.map(row).join('')}`:''}
</div></div>${S.sheet}`};
/* what a partner sent: look, call, then approve or send back */
const reviewPart=b=>`<div class="card" style="margin-bottom:14px"><div class="b">${b.submitted_at?'מחכה לבדיקה שלכם':'השותף עוד לא שלח לאישור'}</div><p class="small" style="margin:4px 0 12px">בודקים פרטים, תמונות, תעודות ומסמכים. האישור מאשר גם אותם.</p>
 <button class="btn lime" data-act="approve:${b.id}" ${S.busy?'disabled':''}>אישור ופרסום</button>
 <div style="height:14px"></div>${field('rnote','מה צריך לתקן?','maxlength="500" dir="auto"')}<button class="btn ghost" style="background:var(--paper)" data-act="sendback:${b.id}" ${S.busy?'disabled':''}>החזרה לשותף</button></div>`;
V['s-edit']=()=>{const b=(S.places||[]).find(x=>x.id==S.biz.id);return `<div class="screen"><div class="body">${back('s-list',S.biz.id?'פרטי העסק':'עסק חדש')}
 ${b?b.published?pauseCard(b):reviewPart(b):''}
 ${b?`<h3 class="st">תמונות</h3>${photosPart(b)}${b.kind=='pt'?`<h3 class="st">תעודות מאמן/ת</h3>${certsPart(b)}`:''}${papersPart(b)}<h3 class="st">המאמנים והצוות</h3>${teamPart(b)}${servicesPart()}<h3 class="st">פרטי העסק</h3>`:''}
 ${nameFields()}${whereFields()}${langFields()}${bioFields()}${hoursFields()}
 <button class="btn" style="margin-top:14px" data-act="bizok" ${S.busy?'disabled':''}>${S.busy=='biz'?'שומרים…':S.biz.id?'שמירה':'הוספת העסק'}</button>
 ${b&&b.published?`<button class="btn ghost" style="margin-top:8px" data-place="${b.id}">תצוגה כמו ללקוח</button><button class="small b" style="display:block;margin:10px auto 0;color:#B3261E;min-height:44px" data-act="unpublish:${b.id}">הסתרה מהאפליקציה</button>`:''}
</div></div>${S.sheet}`};


/* what a partner pays, in words */
const freeNow=()=>{const b=S.user&&S.user.business;return b&&b.free_until&&new Date(b.free_until)>new Date()?b.free_until:null};
const feeInfo=()=>`<div class="list">${[
 ['heart','3 החודשים הראשונים חינם','אין עמלה. המתאמנים משלמים, והסכום המלא נשאר אצלכם. הספירה מתחילה ביום שהעמוד עולה.'],
 ['coin','אחר כך עמלה, רק על מה שנמכר דרך Fitdar','היא תלויה בסוג העסק. תקבלו אותה בכתב, ותאשרו לפני שהיא מתחילה.'],
 ['check','אין דמי הצטרפות ואין מנוי','אם לא מכרתם דרכנו, לא שילמתם.'],
 ['users','עמותות ומלכ״רים לא משלמים עמלה','אחרי שבדקנו את האישור הרשמי.']].map(([i,a,t])=>`<div class="it" style="align-items:flex-start">${ic(i)}<span class="col grow"><span class="b">${a}</span><span class="small">${t}</span></span></div>`).join('')}</div>`;
/* closed until tapped, always last on the page */
const howBox=()=>`<div class="card how"><button class="row" data-act="how" aria-expanded="${S.how}" style="width:100%;text-align:start;min-height:44px">${ic('alert')}<span class="grow b">איך זה עובד</span><span class="turn ${S.how?'up':''}">${ic('down')}</span></button>
 ${S.how?`<div style="margin-top:12px">${freeNow()?`<p style="margin:0 0 8px"><span>בלי עמלה עד</span> <b>${longDate(freeNow())}</b></p>`:''}${feeInfo()}<p class="note" style="margin:8px 0 0">לא כולל עמלת הסליקה של Grow.</p></div>`:''}</div>`;
/* the look-around version: the same page with made-up purchases of the last months */
const SAMPLE_SALES=(()=>{const L=[['נועה לוי','session',8000],['דניאל מור','session',8000],['יעל ברק','pass',69000],['רועי גבאי','membership',89000],['לינה סעד','course',96000]],now=new Date(),out=[];
 for(let i=0;i<70;i++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i*3),[customer,kind,n]=L[(i*3+(i>>2))%5];out.push({id:'x'+i,sold_on:ymd(d),item:null,kind,customer,sample:true,amount_agorot:n,commission_agorot:0,vat_agorot:0})}return out})();
/* The period on screen, as its first and last day. S.mper: a number of days, ytd, q<year>-<quarter> or custom. */
const daysAgo=n=>{const d=new Date();return ymd(new Date(d.getFullYear(),d.getMonth(),d.getDate()-n))};
const period=()=>{const k=S.mper,now=new Date(),today=ymd(now);
 if(k=='custom')return S.mrange;
 if(k=='ytd')return [`${now.getFullYear()}-01-01`,today];
 if(k[0]=='q'){const [y,q]=k.slice(1).split('-').map(Number),end=ymd(new Date(y,q*3,0));return [ymd(new Date(y,q*3-3,1)),end>today?today:end]}
 return [daysAgo(k-1),today]};
/* this quarter and the three before it */
const quarters=()=>[0,1,2,3].map(i=>{const d=new Date(),m=new Date(d.getFullYear(),d.getMonth()-i*3,1);return `q${m.getFullYear()}-${Math.floor(m.getMonth()/3)+1}`});
const PERIODS=[['1','היום'],['30','30 הימים האחרונים'],['60','60 הימים האחרונים'],['90','90 הימים האחרונים'],['ytd','מתחילת השנה']];
const periodName=k=>k=='custom'?'תאריכים לבחירה':k[0]=='q'?`רבעון ${k.slice(-1)}, ${k.slice(1,5)}`:PERIODS.find(([id])=>id==k)[1];
const periodDates=()=>{const [a,b]=period();return a==b?longDate(a):`${longDate(a)} – ${longDate(b)}`};
const periodSheet=()=>{const [a,b]=period(),pick=(k,l)=>`<button class="chip ${S.mper==k?'on':''}" data-act="mper:${k}" aria-pressed="${S.mper==k}">${l}</button>`,day=(id,l,v)=>`<div class="field grow" style="margin:0"><label for="${id}">${l}</label><input id="${id}" type="date" value="${v}" max="${ymd(new Date())}"></div>`;
 return sheet('איזו תקופה להציג?',`<div class="chips wrap" style="margin-top:12px">${PERIODS.map(([k,l])=>pick(k,l)).join('')}</div>
 <h3 class="st">לפי רבעון</h3><div class="chips wrap">${quarters().map(k=>pick(k,periodName(k))).join('')}</div>
 <h3 class="st">תאריכים לבחירה</h3><div class="row dates">${day('mfrom','מתאריך',a)}${day('mto','עד תאריך',b)}</div>
 <button class="btn" style="margin-top:14px" data-act="mdates">הצגת התאריכים האלה</button>`)};
const saleRow=x=>`<div class="it"><span class="col grow"><span class="b">${x.customer?x.sample?x.customer:`<bdi>${esc(x.customer)}</bdi>`:'לקוח/ה מ-Fitdar'}</span><span class="small">${spans([x.item?`<bdi>${esc(x.item)}</bdi>`:KINDS[x.kind],longDate(x.sold_on)])}</span></span><span class="b">${paid(x.amount_agorot)}</span></div>`;
V['p-money']=()=>{const loading=S.user&&S.sales===null,all=S.user?S.sales||[]:SAMPLE_SALES,[from,to]=period(),L=all.filter(x=>x.sold_on>=from&&x.sold_on<=to),com=saleSum(L,'commission_agorot')+saleSum(L,'vat_agorot');
 const inMonth=m=>saleSum(L.filter(x=>x.sold_on.startsWith(m)),'amount_agorot'),months=[...new Set(L.map(x=>x.sold_on.slice(0,7)))].sort().reverse(),tall=Math.max(1,...months.map(inMonth));
 return `<div class="screen"><div class="body"><div class="top"><h2 class="t" style="margin:0">הכסף שלי</h2></div>
 <div class="duo"><div>
 <button class="card row" data-act="mfilter" aria-haspopup="dialog" style="width:100%;text-align:start;margin-bottom:12px">${ic('filter')}<span class="col grow"><span class="b">${periodName(S.mper)}</span><span class="small">${periodDates()}</span></span>${ic('down')}</button>
 <div class="wallet"><span style="font-size:14px;color:#DCE4FF">נכנס דרך Fitdar</span><div class="big" style="margin-top:4px">${paid(saleSum(L,'amount_agorot'))}</div>
 <div class="row" style="margin-top:14px;gap:20px;color:#DCE4FF;font-size:14px"><span class="col"><span>רכישות</span><b style="color:#fff;font-size:18px">${L.length}</b></span><span class="col"><span>עמלה ומע״מ</span><b style="color:#fff;font-size:18px">${paid(com)}</b></span></div></div>
 ${months.length>1?`<h3 class="st">חודש אחרי חודש</h3><div class="card list">${months.map(m=>`<div class="it"><span class="col grow" style="gap:6px"><span class="b">${monthName(m)}</span><span class="bar"><i style="width:${inMonth(m)/tall*100}%"></i></span></span><span class="b">${paid(inMonth(m))}</span></div>`).join('')}</div>`:''}
 </div><div>
 <h3 class="st">מי שילם, על מה ומתי</h3>${loading?'<p class="sub">טוענים…</p>':L.length?`<div class="card list">${L.slice(0,S.mmax).map(saleRow).join('')}</div>${L.length>S.mmax?'<button class="btn ghost" style="margin-top:10px" data-act="mmore">להציג עוד</button>':''}`:all.length?emptyCard('אין רכישות בתקופה הזאת','אפשר לבחור תקופה אחרת בכפתור הסינון.'):emptyCard('עוד אין רכישות','כל מכירה דרך Fitdar תופיע כאן: מי קנה, מה ומתי.')}
 ${S.user?`<h3 class="st">חשבוניות</h3>${emptyCard('עוד אין חשבוניות','חשבוניות על העמלה יופיעו כאן כל חודש.')}`:''}
 </div></div>
 <div style="height:14px"></div>${howBox()}
</div>${pTabs('p-money')}</div>${S.sheet}`};

/* ---------- sheets ---------- */
const feeSheet=()=>sheet('כמה זה עולה?',feeInfo()+'<button class="btn" style="margin-top:14px" data-act="close">הבנתי</button>');
/* the address is written out too, for a phone without a mail app */
const MAIL='info@annettedemirjian.com';
const contactSheet=()=>sheet('יצירת קשר עם Fitdar',`<p style="margin:4px 0 14px">יש לכם שאלה, משהו לא עובד או רעיון לשיפור? כתבו לנו ונחזור אליכם.</p>
 <button class="btn" data-act="mailus">${ic('msg')}כתיבת מייל</button><p class="small" style="margin:12px 0 0;text-align:center"><bdi dir="ltr" style="user-select:text;-webkit-user-select:text">${MAIL}</bdi></p>`);
/* what a partner sells. Signed in: src/listings.ts. Otherwise this sample. */
const SAMPLE_SERVICES=[{id:'1',minutes:50,times:[{day:0,at:'18:00'},{day:2,at:'18:00'}],kind:'session',name:'פילאטיס מכשירים',price_agorot:8000,group_size:8},{id:'2',kind:'pass',name:'כרטיסייה 10 כניסות',price_agorot:69000,sessions:10},{id:'3',kind:'course',name:'קורס פילאטיס למתחילים',price_agorot:96000,sessions:12,months:3,group_size:8,trial_agorot:6000}];
const MODES={place:'פנים אל פנים',online:'אונליין',both:'פנים אל פנים או אונליין'};
const svcLine=x=>[KINDS[x.kind],x.sessions&&`${x.sessions} מפגשים`,x.minutes&&`${x.minutes} דק׳`,x.group_size&&`עד ${x.group_size} משתתפים`,x.trial_agorot&&`ניסיון ב-${paid(x.trial_agorot)}`,x.platform&&esc(x.platform),x.kind!='online'&&MODES[x.mode||'place']].filter(Boolean);
const num=k=>{const n=parseFloat(val(k).replace(',','.'));return n>0?n:0};
const svcSheet=()=>{const k=S.skind,course=k=='course',online=k=='online';return sheet(S.sid?'עריכת שירות':'שירות חדש',`
 <div class="chips wrap" role="group" aria-label="סוג" style="margin:8px 0 14px">${Object.entries(KINDS).map(([id,l])=>`<button class="chip ${k==id?'on':''}" style="${k==id?'':'background:var(--paper)'}" data-act="skind:${id}" aria-pressed="${k==id}">${l}</button>`).join('')}</div>
 ${course?'<p class="small" style="margin:0 0 12px">קבוצה קבועה לאורך זמן, שנמכרת ברכישה אחת. למשל קורס שחייה.</p>':online?'<p class="small" style="margin:0 0 12px">תוכנית מרחוק בתשלום חודשי. נציג אותה למתאמנים בשפות שלכם, מכל הארץ.</p>':''}
 <p class="note" style="margin:0 0 12px">${online?'איך מאשרים? בכפתור, פעם בחודש. אחרי כל מפגש הלקוח נותן לכם גם קוד, בלי סריקה.':S.smode=='online'?'איך מאשרים? אחרי כל מפגש הלקוח נותן לכם קוד, בלי סריקה.':'איך מאשרים? סורקים את הברקוד של הלקוח בכל כניסה.'}</p>
 <p class="note" style="margin:0 0 12px">אימון של אחד על אחד וליווי אונליין: הלקוח שולח בקשה בלי שעה, ואתם עונים תוך 24 שעות. שעות קבועות מופיעות רק לקבוצות.</p>
 <label class="svcph">${S.sphoto?`<img src="${esc(S.sphoto)}" alt="">`:`<span>${ic('cam')}</span>`}<b>${S.sphoto?'החלפת התמונה של השירות':'תמונה של השירות'}</b><input type="file" accept="image/*" data-pic="service" aria-label="תמונה של השירות"></label>
 ${field('sname','שם','maxlength="120"')}
 <div class="field"><label for="f-sabout">מה מחכה למתאמנים? (לא חובה)</label><textarea id="f-sabout" data-f="sabout" maxlength="1000" dir="auto" placeholder="מה עושים, למי זה מתאים ומה כדאי להביא"></textarea></div>
 <div class="field"><label for="f-sinc">מה כלול? כל דבר בשורה חדשה (לא חובה)</label><textarea id="f-sinc" data-f="sinc" maxlength="1000" dir="auto" placeholder="ציוד, מגבת, תוכנית אישית"></textarea></div>
 ${online?'':`${lbl('איך זה קורה?')}<div class="chips wrap" role="group" style="margin-bottom:14px">${Object.entries(MODES).map(([id,l])=>`<button class="chip ${S.smode==id?'on':''}" data-act="smode:${id}" aria-pressed="${S.smode==id}">${l}</button>`).join('')}</div>`}
 ${field('sprice',{session:'מחיר לאימון אחד, ₪',pass:'מחיר לכל הכרטיסייה, ₪',course:'מחיר לקורס, ₪'}[k]||'מחיר לחודש, ₪','inputmode="decimal"',1)}
 ${course||k=='pass'?field('ssessions','כמה מפגשים?','inputmode="numeric"',1):''}
 ${course||k=='pass'?field('smonths',course?'כמה חודשים?':'לכמה חודשים היא בתוקף? (לא חובה)','inputmode="numeric"',1):''}
 ${course||k=='session'?field('sgroup','עד כמה משתתפים? לאימון אישי כתבו 1','inputmode="numeric"',1):''}
 ${course?field('strial','מחיר מפגש ניסיון, ₪ (לא חובה)','inputmode="decimal"',1):''}
 ${course||k=='session'?`${field('sminutes','כמה דקות נמשך? (לא חובה)','inputmode="numeric"',1)}
 ${lbl('מתי זה קורה, כל שבוע? (לא חובה)')}<div class="chips wrap">${S.stimes.map((t,i)=>`<button class="chip on" data-act="offtime:${i}" aria-label="הסרה"><span>${DAY_NAMES[t.day]} ${esc(t.at)}</span> ✕</button>`).join('')}</div>
 <div class="row" style="gap:8px;margin:8px 0 14px"><div class="field grow" style="margin:0"><select id="tday" aria-label="יום">${DAY_NAMES.map((d,i)=>`<option value="${i}" ${S.tday==i?'selected':''}>${d}</option>`).join('')}</select></div><div class="field" style="margin:0"><input id="tat" type="time" value="${S.tat}" aria-label="שעה"></div><button class="btn sm" style="min-height:52px" data-act="addtime">הוספה</button></div>`:''}
 ${online?field('splatform','דרך איזו אפליקציה? (לא חובה)','placeholder="TrainingPeaks" maxlength="60"',1):''}
 <button class="btn" style="margin-top:14px" data-act="svcok" ${S.busy?'disabled':''}>${S.busy=='svc'?'שומרים…':'שמירה'}</button>
 ${S.sid?`<button class="btn ghost" style="background:var(--paper);margin-top:8px;color:#B3261E" data-act="svcoff">הסרת השירות</button>`:''}`)};
function openDev(id){S.devId=id;S.sheet=S.devHtml=devSheet(id)}
/* our keys for that brand are not in place yet (Supabase function "wearables") */
const soon=id=>S.w.direct[id]===false;
function devSheet(id){const d=DEV.find(x=>x.id==id),st=S.w.status[id];
 const step=(n,t,b)=>`<div class="it" style="align-items:flex-start"><span class="tile t-p b" style="width:32px;height:32px;border-radius:50%">${n}</span><span class="col grow"><span class="b">${t}</span><span class="small">${b}</span></span></div>`;
 const off=`<button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="devoff:${id}">ניתוק</button>`;
 let body;
 if(st=='on')body=`<p class="small" style="margin:12px 0">עודכן ב-${hhmm(S.w.syncedAt)}. אימונים חדשים נכנסים בכל פתיחה של האפליקציה.</p>${id=='garmin'&&!S.w.workouts.some(w=>w.source=='garmin')?'<p class="small" style="margin:0 0 12px">האימון הבא שתסנכרנו מהשעון יופיע כאן. Garmin שולחת אימונים מרגע החיבור והלאה.</p>':''}<button class="btn" data-act="devsync">עדכון עכשיו</button>${off}`;
 else if(st=='waiting')body=`<p style="margin:12px 0 4px">עוד לא הגיעו נתונים מ-${d.name}.</p><div class="list" style="margin-bottom:12px">${step(1,'בודקים שיש אימון או דופק מהשעון','באפליקציית בריאות באייפון.')+step(2,'בודקים שאישרתם ל-Fitdar','אפליקציית בריאות, בפרופיל שלכם, תחת אפליקציות.')}</div><button class="btn" data-act="devsync">בדיקה שוב</button>${off}`;
 else if(soon(id))body=`<p style="margin:12px 0 16px">החיבור הישיר ל-${d.name} ייפתח בקרוב. תתחברו עם החשבון שלכם ב-${d.name}, וזהו.</p><button class="btn" data-act="close">הבנתי</button>`;
 else body=`<p class="small" style="margin:12px 0 4px">${id=='apple'?'האייפון ישאל מה Fitdar יכולה לקרוא. מסמנים הכול.':`ייפתח דף הכניסה של ${d.name}, ושם מאשרים.`}</p><div class="list" style="margin-bottom:12px">${d.gets.split(', ').map(g=>`<div class="it">${ic('check')}<span class="grow">${g}</span></div>`).join('')}</div>
  <p class="note" style="margin:0 0 14px">${ic('lock')} רק קריאה. אפשר לנתק בכל רגע.</p><button class="btn" data-act="devok:${id}">חיבור</button>`;
 return `<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="${d.name}" style="max-height:88%;overflow-y:auto"><div class="grab"></div>
 <div class="row"><span class="dev">${devLogo(d)}</span><span class="b grow" style="font-size:19px">${st=='on'?`${d.name} מחובר`:`חיבור ${d.name}`}</span></div>${body}</div></div>`}
const CANCEL=[['מתי מחויבים','הכרטיס נשמר בהזמנה אצל חברת הסליקה Grow. Fitdar לא שומרת את פרטי הכרטיס. החיוב בפועל רק אחרי האימון, או לפי הסעיפים כאן.'],['ביטול חינם','עד 8 שעות לפני תחילת האימון. לא מחויבים בכלום.'],['ביטול מאוחר','פחות מ-8 שעות לפני האימון: חיוב 50% מהמחיר.'],['לא הגעתם','בלי סריקת קוד בכניסה: חיוב 100% מהמחיר.'],['הזמנה של הרגע האחרון','אימון שמתחיל בפחות מ-8 שעות: ביטול חינם רק ב-30 הדקות הראשונות אחרי ההזמנה.'],['העסק ביטל','החזר מלא, כולל קרדיט שמומש. העסק יכול לתת גם אימון חינם או 50% הנחה על אימון אחר, ובכל מקרה אפשר לכתוב עליו ביקורת.'],['לאן הולך הכסף','דמי הביטול ואי-ההגעה עוברים לעסק, בניכוי העמלה של Fitdar אם היא חלה.'],['החזרים','החזר לכרטיס תוך עד 14 ימי עסקים.']];
const cancelRules=()=>`<div class="list">${CANCEL.map(([a,b])=>`<div class="it" style="align-items:flex-start"><span class="col"><span class="b">${a}</span><span class="small">${b}</span></span></div>`).join('')}</div>`;
/* the terms and the privacy policy in the language of the app: prototype/legal.js */
const LEGAL_TITLE={terms:'תנאי השימוש','partner-terms':'תנאי השותפים',privacy:'מדיניות הפרטיות'};
const legalSheet=k=>{let n=0;
 const line=l=>l=='@cancel'?cancelRules():l=='@who'?`<p>${LEGAL_WHO[S.ui]}</p>`:l[0]=='#'?`<h3>${++n}. ${l.slice(2)}</h3>`:l[0]=='-'?`<p class="li">${l.slice(2)}</p>`:`<p>${l}</p>`;
 return sheet(LEGAL_TITLE[k],`<p class="note" style="margin:4px 0 10px">טיוטה לבדיקת עורך דין.</p><div class="legal">${LEGAL[k][S.ui].split('\n').map(line).join('').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}</div><button class="btn" style="margin-top:14px" data-act="close2">הבנתי</button>`)};
function termsSheet(){return `<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="תנאי ביטול והחזרים" style="max-height:86%;overflow-y:auto"><div class="grab"></div>
 <div class="b" style="font-size:20px;margin-bottom:6px">תנאי ביטול והחזרים</div><p class="small" style="margin:0 0 10px">חלים על כל הזמנה דרך Fitdar, בכל המקומות.</p>
 ${cancelRules()}
 <p class="note" style="margin:8px 0 14px">טיוטה לבדיקת עורך דין. כל זכות לפי חוק הגנת הצרכן נשמרת.</p>
 <button class="btn" data-act="close2">הבנתי</button></div></div>`}
function delSheet(r){const t=r=='t';const gone=t?['הפרופיל, התמונה והעדפות האימון',...(S.user&&S.user.business?['עמוד העסק שלכם ב-Fitdar']:[]),'הקרדיט בארנק וקוד חבר מביא חבר','היסטוריית אימונים, XP ותגים','החיבור לשעון ולאפליקציות והנתונים שיובאו מהם','כרטיס האשראי השמור']:['עמוד העסק, התמונות והמחירים, מהחיפוש ומהמפה','פרטי הצוות וההרשאות','רשימת הלקוחות שלכם באפליקציה','פרטי הבנק שלכם, אחרי ההעברה האחרונה','הביקורות שקיבלתם'];
 const kept=t?['קבלות וחשבוניות על רכישות: נשמרות 7 שנים כפי שמחייב החוק','ביקורות שכתבתם: נשארות בלי שם ובלי תמונה']:['חשבוניות ודוחות עמלה: נשמרים 7 שנים כפי שמחייב החוק','רישום רכישות הלקוחות שלכם: נשמר לצורכי חשבונאות והחזרים'];
 const before=t?'הזמנה עתידית אחת (מחר 07:00) תבוטל עכשיו. היא עדיין בטווח הביטול החינמי, כך שלא תחויבו.':'3 הזמנות עתידיות יבוטלו והלקוחות יקבלו החזר מלא. ₪2,184 שמגיעים לכם יועברו ביום ה׳ כרגיל.';
 return `<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="מחיקת חשבון" style="max-height:88%;overflow-y:auto"><div class="grab"></div>
 <div class="b" style="font-size:20px">${t?'למחוק את החשבון?':'למחוק את חשבון השותף?'}</div><p class="small" style="margin:4px 0 12px">המחיקה סופית ותושלם תוך 30 יום. אפשר לבטל אותה עד אז בכניסה חוזרת. התמונה והכרטיסים השמורים נמחקים מיד.</p>
 ${S.user?'':`<div class="warn" style="margin-bottom:12px">${before}</div>`}
 <div class="b" style="margin-bottom:4px">מה נמחק</div><div class="list">${gone.map(x=>`<div class="it" style="padding:8px 0">${ic('check')}<span class="small" style="color:var(--ink)">${x}</span></div>`).join('')}</div>
 <div class="b" style="margin:10px 0 4px">מה נשמר</div><div class="list">${kept.map(x=>`<div class="it" style="padding:8px 0">${ic('lock')}<span class="small" style="color:var(--ink)">${x}</span></div>`).join('')}</div>
 <div style="margin-top:12px">${field('del','כדי לאשר, כתבו "מחיקה"','autocomplete="off" autocapitalize="off"')}</div>
 <button class="btn" style="background:#B3261E" data-act="delok:${r}" ${S.busy?'disabled':''}>${S.busy=='del'?'רגע…':'מחיקת החשבון לצמיתות'}</button>
 <button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="close2">ביטול</button></div></div>`}
/* signed in again within the 30 days: they choose before anything else */
const keepSheet=()=>`<div class="sheet-bg"><div class="sheet" role="dialog" aria-label="החשבון בתהליך מחיקה"><div class="grab"></div>
 <div class="b" style="font-size:20px">החשבון בתהליך מחיקה</div><p style="margin:6px 0 16px"><span>הוא יימחק סופית בתאריך</span> <b>${longDate(S.user.deletion)}</b>.</p>
 <button class="btn" data-act="keep" ${S.busy?'disabled':''}>${S.busy=='keep'?'רגע…':'להשאיר את החשבון'}</button>
 <button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="logout">יציאה, המחיקה תימשך</button></div></div>`;
const mailSheet=reset=>sheet('שלחנו לכם מייל',`<p style="margin:0 0 8px"><bdi class="b">${esc(S.f.email)}</bdi></p><p class="sub">${reset?'פתחו אותו באייפון הזה ולחצו על הקישור כדי לבחור סיסמה חדשה.':'פתחו אותו באייפון הזה ולחצו על הקישור. הוא יחזיר אתכם לכאן, כבר מחוברים.'}</p><p class="note" style="margin:0 0 14px">לא הגיע? בדקו גם בספאם.</p><button class="btn" data-act="close">הבנתי</button>`);
const passSheet=()=>sheet('סיסמה חדשה',`${field('newpass','סיסמה (לפחות 8 תווים)','type="password" autocomplete="new-password"',1)}<button class="btn" data-act="newpass" ${S.busy?'disabled':''}>${S.busy=='mail'?'רגע…':'שמירה'}</button>`);
const starPick=()=>`<div class="row" style="gap:6px;justify-content:center;margin:4px 0 12px" role="radiogroup" aria-label="דירוג">${[1,2,3,4,5].map(i=>`<button class="starbtn ${i<=S.stars?'on':''}" data-act="stars:${i}" role="radio" aria-checked="${S.stars==i}" aria-label="${i} מתוך 5">${starSvg}</button>`).join('')}</div>`;
const rateSheet=()=>sheet('איך היה?',`<p class="b" style="margin:0 0 4px"><bdi>${bizOnPage().name}</bdi></p><p class="small" style="margin:0 0 10px">כתבו מה שהייתם רוצים לדעת לפני שבאים. השם שלכם יופיע כשם פרטי ואות.</p>
 ${starPick()}${S.err.stars?`<p class="ferr" style="text-align:center;margin:-6px 0 10px">${S.err.stars}</p>`:''}
 <div class="field"><label for="f-rtext">כמה מילים (לא חובה)</label><textarea id="f-rtext" data-f="rtext" maxlength="600" dir="auto"></textarea></div>
 ${agree('trained',S.scr=='t-ticket'?'העסק ביטל לי הזמנה, וזו החוויה שלי':'התאמנתי כאן, וזו החוויה שלי')}
 <button class="btn" data-act="rateok" ${S.busy?'disabled':''}>${S.busy=='rate'?'שומרים…':'פרסום הביקורת'}</button>`);
const bizOnPage=()=>{if(S.scr=='t-ticket'){const b=bookingOnPage();return {id:b.business_id,name:esc(b.business)}}const p=placeOf(S.place);return p&&p.live?{id:p.biz.id,name:esc(p.biz.name)}:{id:null,name:''}};
const safetySheet=book=>sheet('מתאמנים בטוח',`<p class="small" style="margin:0 0 4px">כמה כללים פשוטים לאימון עם מישהו שעוד לא הכרתם.</p>
 <div class="list">${SAFETY.map(([i,a,b])=>`<div class="it" style="align-items:flex-start">${ic(i)}<span class="col grow"><span class="b">${a}</span><span class="small">${b}</span></span></div>`).join('')}</div>
 <p class="note" style="margin:8px 0 12px">${NO_LIABILITY} <span>טיוטה לבדיקת עורך דין.</span></p>
 ${book?`${agree('safe','קראתי, והאחריות על האימון ועל המפגש היא שלי')}<button class="btn" data-act="safeok">המשך להזמנה</button>`:'<button class="btn" data-act="close">הבנתי</button>'}`);
const photoSheet=i=>{const P=picsBiz().photos;return sheet(`תמונה ${i+1}`,`<img src="${esc(P[i])}" alt="" style="width:100%;border-radius:18px;margin:6px 0 14px;display:block">${i?`<button class="btn" data-act="photomain:${i}">להפוך לתמונה הראשית</button>`:''}<button class="btn ghost" style="background:var(--paper);margin-top:8px;color:#B3261E" data-act="photooff:${i}">הסרת התמונה</button>`)};
/* a new certificate waits here (S.mcert) and is sent together with the profile */
const memberCerts=()=>{const b=picsBiz(),m=(b.team||[])[S.member],L=m?certsOf(b,m):[];return `<div style="background:var(--paper);border-radius:18px;padding:14px;margin:0 0 14px"><div class="b" style="margin-bottom:10px">תעודת הסמכה</div>
 ${L.map(c=>`<div style="margin-bottom:10px">${paperCard(c,b)}</div>`).join('')}
 ${S.mcert?`<p class="row small b" style="margin:0 0 12px">${ic('check')}<span>${S.mcert.ext=='pdf'?'קובץ PDF נבחר':'התמונה נבחרה'}</span></p>${field('mcname','שם התעודה','maxlength="120" dir="auto" placeholder="למשל: מדריך חדר כושר, מכון וינגייט"')}${showChoice(S.cshow)}`:''}
 ${fileBtn('mcert',S.mcert?'החלפת הקובץ':L.length?'הוספת תעודה':PICK_FILE,1)}${S.err.mcert?`<p class="ferr" style="margin:10px 0 0">${S.err.mcert}</p>`:''}</div>`};
/* S.member is their place in the team, or -1 for someone new */
const memberSheet=()=>sheet(S.member<0?'הוספה לצוות':'עריכה',`
 <label class="svcph" style="margin-top:10px">${S.mphoto?`<img src="${esc(S.mphoto)}" alt="" style="border-radius:50%">`:`<span style="border-radius:50%">${ic('cam')}</span>`}<b>${S.mphoto?'החלפת תמונה':'הוספת תמונה'}</b><input type="file" accept="image/*" data-pic="member" aria-label="הוספת תמונה"></label>
 ${field('mfirst','שם פרטי','maxlength="40" dir="auto"')}
 ${field('mlast','שם משפחה','maxlength="40" dir="auto"')}
 ${field('mrole','תפקיד','maxlength="80" dir="auto" placeholder="למשל: מאמנת פילאטיס"')}
 <div class="field"><label for="f-mabout">כמה מילים עליהם (לא חובה)</label><textarea id="f-mabout" data-f="mabout" maxlength="300" dir="auto" placeholder="במה הם מתמחים ועם מי הם עובדים"></textarea></div>
 <div class="row" style="margin:0 0 14px"><span class="col grow"><span class="b" style="font-size:15px">מאמן/ת מתאמנים</span><span class="small">למאמנים חובה לצרף תעודה. לקבלה ולניהול לא צריך.</span></span>${sw(S.mcoach,'mcoach')}</div>
 ${S.mcoach?memberCerts():''}
 <p class="note" style="margin:0 0 14px">הוסיפו רק אנשים שהסכימו להופיע באפליקציה.</p>
 <button class="btn" data-act="memberok" ${S.busy?'disabled':''}>${S.busy=='team'?'שומרים…':'שמירה'}</button>
 ${S.member>0?`<button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="memberfirst" ${S.busy?'disabled':''}>להציג ראשונים ברשימה</button>`:''}
 ${S.member>=0?`<button class="btn ghost" style="background:var(--paper);margin-top:8px;color:#B3261E" data-act="memberoff" ${S.busy?'disabled':''}>הסרה מהצוות</button>`:''}`);
const certSheet=(c,url)=>sheet(paperName(c),`<img src="${esc(url)}" alt="" style="width:100%;border-radius:18px;margin:6px 0 14px;display:block">${c.verified_at?`<p style="margin:0 0 14px" class="verified">${ic('shield')}נבדקה על ידי Fitdar</p>`:''}<button class="btn" data-act="close2">סגירה</button>`);

const done='<button class="btn" style="margin-top:18px" data-act="saveprefs">שמירה</button>';
const PICK={sports:()=>sheet('הספורט שלי',sportChips()+done),goals:()=>sheet('המטרות שלי',`<p class="small" style="margin:0 0 12px">אפשר לבחור עד 3.</p>${goalChips()}${done}`),area:()=>sheet('מיקום ומרחק',`<div style="height:8px"></div>${areaFields()}${done}`)};
const note=(title,text)=>sheet(title,`<p style="margin:0 0 16px">${text}</p><button class="btn" data-act="close">הבנתי</button>`);
/* news and deals from Fitdar: read here by everyone signed in, sent to the phones of those who switched them on */
const inMine=t=>esc(t[S.ui]||t[LANGS.map(([k])=>k).find(k=>t[k])]||'');
const unread=()=>(S.news.news||[]).some(n=>!S.news.seen||n.created_at>S.news.seen);
const newsSheet=()=>{const w=S.news;return S.newsHtml=sheet('התראות',!S.user?`<p style="margin:0 0 16px">נרשמים, ומקבלים חדשות ומבצעים מ-Fitdar.</p><button class="btn" data-go="${S.scr[0]=='p'?'p':'t'}-auth">הרשמה או כניסה</button>`:`
 <div class="row" style="padding:10px 0 14px;border-bottom:1px solid var(--line)"><span class="col grow"><span class="b">חדשות ומבצעים</span><span class="small">התראות מ-Fitdar לטלפון. אפשר לכבות בכל רגע.</span></span>${sw(w.on,w.on?'newsoff':'newson')}</div>
 ${w.denied?`<p class="warn" style="margin:12px 0 0"><span>ההתראות של Fitdar כבויות בהגדרות הטלפון.</span> <button class="b" style="color:var(--blue);min-height:44px" data-act="locset">פתיחת ההגדרות</button></p>`:''}
 <div class="list">${!w.news?'<p class="small" style="margin:14px 0">לא הצלחנו לטעון את החדשות. נסו שוב בעוד רגע.</p>':w.news.map(n=>`<div class="it"><span class="col grow"><bdi class="b">${inMine(n.title)}</bdi><bdi style="white-space:pre-line">${inMine(n.body)}</bdi><span class="small">${longDate(n.created_at)}</span></span></div>`).join('')||'<p class="small" style="margin:14px 0">עוד אין חדשות. כשיהיו, הן יופיעו כאן.</p>'}</div>
 <button class="btn" style="margin-top:14px" data-act="close">סגירה</button>`)};
/* asked once, in our own words, before the phone's own question */
const newsAsk=()=>sheet('שנעדכן אתכם?',`<p style="margin:0 0 16px">נשלח התראה כשיש מבצע, מקום חדש או חדשות מ-Fitdar. אפשר לכבות בכל רגע.</p><button class="btn" data-act="newson">כן, תעדכנו אותי</button><button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="newslater">לא עכשיו</button>`);
function askNews(){if(WEB||!S.user||S.news.asked||S.news.on||S.sheet||!['t-home','p-home'].includes(S.scr))return;S.news.asked=true;native({type:'news:later'});S.sheet=newsAsk();render()}
function openNews(){S.sheet=newsSheet();const last=S.user&&S.news.news&&S.news.news[0];if(last&&unread()){S.news.seen=last.created_at;native({type:'news:seen',at:last.created_at})}}
const written=()=>LANGS.map(([k])=>k).filter(k=>val('nt_'+k)||val('nb_'+k));
const writeSheet=()=>sheet('הודעה לכל המשתמשים',`<p class="small" style="margin:0 0 12px">כל אחד מקבל אותה בשפת האפליקציה שלו. מי שהשפה שלו חסרה יקבל את השפה הראשונה שכתבתם.</p>
 <div class="seg" style="background:var(--paper);margin-bottom:14px">${LANGS.map(([k,n])=>`<button class="${S.nlang==k?'on':''}" data-act="nlang:${k}" aria-pressed="${S.nlang==k}" lang="${k}">${n}</button>`).join('')}</div>
 ${field('nt_'+S.nlang,'כותרת','maxlength="80" dir="auto"')}
 <div class="field"><label for="f-nb">תוכן ההודעה</label><textarea id="f-nb" data-f="nb_${S.nlang}" maxlength="400" dir="auto"></textarea>${S.err['nb_'+S.nlang]?`<span class="ferr">${S.err['nb_'+S.nlang]}</span>`:''}</div>
 <button class="btn" data-act="newscheck">המשך</button>`);
const sendSheet=()=>sheet('לשלוח לכולם?',`<p class="small" style="margin:0 0 12px">ההודעה תופיע באפליקציה אצל כל המשתמשים, ותישלח כהתראה למי שאישר. אי אפשר לבטל אחרי השליחה.</p>
 <div class="list" style="margin-bottom:14px">${written().map(k=>`<div class="it"><span class="col grow"><bdi class="b">${esc(val('nt_'+k))}</bdi><bdi style="white-space:pre-line">${esc(val('nb_'+k))}</bdi></span></div>`).join('')}</div>
 <button class="btn" data-act="newssend" ${S.busy?'disabled':''}>${S.busy=='news'?'שולחים…':'שליחה לכולם'}</button><button class="btn ghost" style="background:var(--paper);margin-top:8px" data-act="newswrite">חזרה לעריכה</button>`);
function checkNews(){
 const L=written(),missing=L.find(k=>!val('nt_'+k)||!val('nb_'+k));S.err={};
 if(!L.length)S.err['nt_'+S.nlang]='שדה חובה';
 else if(missing){S.nlang=missing;S.err[(val('nt_'+missing)?'nb_':'nt_')+missing]='שדה חובה'}
 S.sheet=Object.keys(S.err).length?writeSheet():sendSheet();render();
}
function sendNews(){
 if(S.busy)return;S.busy='news';S.sheet=sendSheet();render();
 const pick=p=>Object.fromEntries(written().map(k=>[k,val(p+k)]));
 native({type:'news:send',title:pick('nt_'),body:pick('nb_')});
}
const NOTES={invite:()=>note('חבר מביא חבר','נרשמים, ומקבלים קוד אישי לשלוח לחברים.')};
const langSheet=()=>`<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="השפות שלי"><div class="grab"></div>
 <div class="b" style="font-size:20px">אילו שפות אתם מדברים?</div><p class="small" style="margin:4px 0 14px">סמנו את כל השפות שאתם מדברים. תראו רק מקומות שנותנים שירות לפחות באחת מהן.</p>
 ${langChips('lang',S.langs)}
 <button class="btn" style="margin-top:18px" data-act="close">סיום</button></div></div>`;
const uiSheet=()=>`<div class="sheet-bg" data-act="close"><div class="sheet" data-stop="1" role="dialog" aria-label="שפת האפליקציה"><div class="grab"></div>
 <div class="b" style="font-size:20px;margin-bottom:6px">שפת האפליקציה</div>
 <div class="list">${LANGS.map(([k,n])=>`<button class="it" style="width:100%;text-align:start;min-height:52px" data-act="ui:${k}" lang="${k}"><span class="langcode">${k.toUpperCase()}</span><span class="grow b">${n}</span>${S.ui==k?ic('check'):''}</button>`).join('')}</div></div></div>`;

/* ---------- app language: screens are written in Hebrew, i18n.js holds the other languages ---------- */
const NUM=/\d[\d,.:]*\d|\d/g;
function tr(text){
 if(S.ui=='he')return text;
 const one=t=>{const nums=t.match(NUM)||[],hit=window.FITDAR_I18N[t.replace(NUM,'#')];if(!hit)return null;
  let i=0;return hit[S.ui].replace(/#(\d)?/g,(_,n)=>nums[n?n-1:i++])};
 const t=text.trim().replace(/\s+/g,' ');if(!/[א-ת]/.test(t))return text;
 const out=one(t)??t.split(' · ').map(x=>one(x)??x).join(' · ');
 return text.replace(/^(\s*)[\s\S]*?(\s*)$/,(_,a,b)=>a+out+b);
}
/* the texts say iPhone; on an iPad they say iPad */
function sayPad(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(w.nextNode()){const t=w.currentNode,s=t.data.replace(/אייפון/g,'אייפד').replace(/iPhone/g,'iPad').replace(/آيفون/g,'آيباد');if(s!=t.data)t.data=s}}
function translate(root){inMyLanguage(root);if(isPad&&!WEB)sayPad(root)}
function inMyLanguage(root){
 if(S.ui=='he')return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(w.nextNode())w.currentNode.data=tr(w.currentNode.data);
 root.querySelectorAll('[placeholder],[aria-label],input[value],textarea').forEach(e=>{
  for(const a of ['placeholder','aria-label'])if(e.hasAttribute(a))e.setAttribute(a,tr(e.getAttribute(a)));
  if(e.matches('input[value]:not(#sq):not([data-f])'))e.value=tr(e.value);
 });
}
/* remembered on the phone, and on the account when signed in (App.tsx) */
function savePrefs(){const p={ui:S.ui,languages:S.langs,chosen:S.langsSet,role:S.role||undefined,saved:S.saved,badges:S.badges};try{localStorage.setItem('fitdar-prefs',JSON.stringify(p))}catch{}native({type:'prefs:save',prefs:p})}
function loadPrefs(p){if(!p||!LANGS.some(([k])=>k==p.ui))return;const l=(p.languages||[]).filter(x=>LANGS.some(([k])=>k==x));S.ui=p.ui;S.langs=l.length?l:[p.ui];S.langsSet=!!p.chosen;S.role=S.side||p.role||S.role;S.saved=[...new Set((p.saved||[]).map(x=>x.split('/')[0]))];S.badges=[...new Set([...S.badges,...(p.badges||[])])]}
const toggle=(list,v)=>{const n=list.includes(v)?list.filter(x=>x!=v):[...list,v];return n.length?n:list}; /* never empty */

/* ---------- render + events ---------- */
const phone=document.getElementById('phone');
/* without an account, the places and numbers are samples */
const SAMPLE=['t-home','t-search','t-now','p-home','p-customers','p-scan','p-listing','p-profile','p-money'];
const sampleNote=()=>`<div class="warn" style="margin-bottom:14px"><span>${S.scr[0]=='p'?'הנתונים כאן הם דוגמה.':'המקומות כאן הם דוגמה.'}</span> <button class="b" style="color:var(--blue)" data-go="${S.scr[0]}-auth">הרשמה או כניסה</button></div>`;
/* Every tap redraws the screen. On the same screen, everything stays exactly where the person scrolled it. */
const SCROLLS='.body,.sheet,.chips,.hs,.gal';
let drawn='';
/* iPad (ipad.css): the tab bar is a menu at the side, and it stays on the inner pages too, under the tab they belong to */
const wide=()=>innerWidth>=700&&innerHeight>=500&&phone.clientWidth>=700;
const isPad=Math.min(screen.width,screen.height)>=700;
const TAB_OF={'t-devices':'t-profile','t-details':'t-profile','t-pay':'t-profile','t-joined':'t-home','p-service':'p-profile'};
function sideMenu(){
 const page=phone.querySelector('.screen');if(!page||page.querySelector(':scope>.tabs')||!/^[tps]-(?!auth|none)/.test(S.scr))return;
 const mine=S.scr[0]!='t'||S.scr=='t-details'&&S.role=='p',on=TAB_OF[S.scr]||(mine?'p-profile':'t-search');
 page.insertAdjacentHTML('beforeend',(mine?pTabs(on=='t-profile'?'p-profile':on):tTabs(on)).replace('class="tabs"','class="tabs inner"'));
}
/* nobody sees the app without an account; only the design page in a browser shows every screen */
const OPEN=['welcome','t-auth','p-auth','join'];
function render(){
 if(WEB)S.scr=webPage(S.scr);
 if(inApp()&&!S.user&&!OPEN.includes(S.scr)){S.scr='welcome';S.sheet='';hist.length=0}
 const f=V[S.scr]||V.welcome,screen=[S.scr,S.step].join(),spots=screen==drawn?[...phone.querySelectorAll(SCROLLS)].map(e=>[e.className,e.scrollTop,e.scrollLeft]):[];drawn=screen;
 let h=f();if(!S.user&&SAMPLE.includes(S.scr))h=h.replace('<div class="body">','<div class="body">'+sampleNote());if(S.sheet&&!h.includes(S.sheet))h+=S.sheet;if(S.toast)h+=`<div class="toast" role="status">${ic(S.toastBad?'alert':'check')}${S.toast}</div>`;phone.innerHTML=h;phone.dataset.scr=S.scr;sideMenu();
 phone.querySelectorAll('[data-f]').forEach(i=>i.value=S.f[i.dataset.f]??'');phone.querySelectorAll('[data-ok]').forEach(i=>i.checked=!!S.ok[i.dataset.ok]);
 phone.querySelectorAll('[data-town]').forEach(i=>{const t=TOWNS.find(x=>x.he==townValue(i.dataset.town));i.value=S.typed[i.dataset.town]??(t?t[S.ui]||t.en:'')});
 document.documentElement.lang=S.ui;document.documentElement.dir=rtl()?'rtl':'ltr';translate(phone);
 for(const e of phone.querySelectorAll(SCROLLS)){const i=spots.findIndex(s=>s[0]==e.className);if(i>=0){const[[,y,x]]=spots.splice(i,1);e.scrollTop=y;e.scrollLeft=x}}
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.go==S.scr));syncMap()}
/* only the partners' pages exist on the website */
const webPage=s=>!S.user||s=='welcome'?'p-auth':/^t-(?!details)/.test(s)||s=='join'?partnerStart():S.user.business||S.user.staff&&/^s-/.test(s)||['p-auth','p-profile','t-details'].includes(s)?s:partnerStart();
/* back arrows return to the screen you came from; screens with a tab bar start a new trail */
const ROOTS=['welcome','t-home','p-home'];
function go(s,isBack){
 if(WEB)s=webPage(s);
 if(S.user&&!S.user.business&&/^p-/.test(s)&&!['p-auth','p-profile','p-none'].includes(s)){S.role=S.side='p';s='join'} /* nothing to show without a business */
 if(s!=S.scr){if(ROOTS.includes(s))hist.length=0;else if(!isBack)hist.push(S.scr)}
 if(s=='t-map'&&wide())s='t-search'; /* the map is already there, beside the list */
 S.scr=s;S.sheet='';S.toast='';S.err={};enter(s);if(location.hash!=='#'+s)history.replaceState(null,'','#'+s);render();const b=phone.querySelector('.body');if(b)b.scrollTop=0;askNews()}
/* only the message goes away afterwards: redrawing would close the keyboard on someone typing */
let tt;function toast(m,bad){S.toast=m;S.toastBad=bad;render();clearTimeout(tt);tt=setTimeout(()=>{S.toast='';phone.querySelector('.toast')?.remove()},bad?4500:2600)}
function enter(s){
 S.typed={};delete S.f.intro;loadBookings();
 if(s=='t-ticket')loadBookedReview();
 if(s=='p-scan'){S.got='';S.f.vcode=''}
 if(s=='t-ask')S.ask={day:0,at:'18:00',slot:0,gift:true},S.f.anote='',S.payBy='card';
 if(s=='join')planJoin();
 if(s=='t-details'){const u=S.user,town=u&&townOf(u.city);Object.assign(S.f,u?{first:u.first,last:u.last,phone:u.phone.replace(/^\+972/,'0'),email:u.email,city:town?town.he:'',addr:u.address,bio:u.bio,friend:'',photo:''}:{first:'',last:'',phone:'',email:'',city:'',addr:'',photo:''})}
 if(s=='t-pay'){if(S.user){S.pay=undefined;native({type:'pay:load'})}else S.pay??=structuredClone(SAMPLE_PAY)}
 if((s=='t-wallet'||s=='t-ask')&&S.user)native({type:'credits:load'});
 if(s=='t-place'){const p=placeOf(S.place);if(p&&p.live)loadReviews(p.biz)}
 if(['p-info','p-langs','p-where','p-hours','p-bio','p-certs','p-papers','p-special','p-cover','p-sign','p-team'].includes(s))editBiz(myBiz());
 if(PARTNER_DATA.includes(s)&&myBiz()){S.biz.id=myBiz().id;loadServices()}
 if(['p-home','p-money'].includes(s)&&S.user)native({type:'sales:load'});
 if(s=='p-preview'&&myBiz().published)loadReviews(myBiz());
 if(['t-home','t-search','t-map','t-now','t-saved','s-list'].includes(s))loadPlaces();
}
const PARTNER_DATA=['p-home','p-listing','p-profile','p-services','p-preview'];
function loadReviews(b){if(!S.reviews||S.reviews.biz!=b.id)S.reviews=null;native({type:'reviews:load',business:b.id})}
const SAMPLE_BIZ={id:null,name:'סטודיו גלים',kind:'studio',cat:'pilates',cats:['pilates','yoga'],phone:'04-0000000',lat:32.8015,lng:34.9885,photos:[],certificates:[],city:'חיפה',address:'שד׳ הנשיא 112',bio:'סטודיו בוטיק קטן על הכרמל. אימונים בקבוצות קטנות על מכשירי רפורמר, למתחילים ולמתקדמים.',langs:['he','en'],open_hours:null,niches:['reformer'],facts:{'place.mode':'phys','team.size':2,'pilates.kit':['ref','mat'],'common.level':['beg','mid'],'common.who':['adults','preg'],'common.format':['small','one'],'common.trial':'less',amenities:['shower','ac','parking'],'ins.biz':'both','ins.client':'incl','pol.health':'before','pol.cancel':'h6','pol.minors':'parent','pol.aid':'yes'},house_rules:'מגיעים 10 דקות לפני, עם גרביים נגד החלקה.',private:{email:'',owner:'',reg:'',signed:null},free_until:null,team:[{id:'1',checked:true,name:'שירה כהן',role:'מאמנת פילאטיס מכשירים',about:'עם דגש על יציבה ונשימה, גם אחרי לידה.',photo:null},{id:'2',checked:true,name:'תומר אלון',role:'מאמן פילאטיס',about:'עובד עם מתחילים ועם מי שחוזרים להתאמן אחרי הפסקה.',photo:null}]};
/* businesses are read again on every visit, so a new one shows up without restarting the app */
function loadPlaces(){if(!S.user)return;native({type:'places:load'});const c=S.city.trim();if(!S.loc.here&&c&&!(c in S.center)){S.center[c]=null;native({type:'places:center',city:c})}}
function loadServices(){if(!S.user)S.services??=structuredClone(SAMPLE_SERVICES);else if(S.biz.id){S.services=undefined;native({type:'listings:load',business:S.biz.id})}else S.services=[]}
/* fills the business form; without a business it starts empty */
function editBiz(b){
 const town=b&&townOf(b.city);
 S.biz={id:b?b.id:null,kind:b&&b.kind||'',cats:b?b.cats.filter(k=>SPORTS[k]):[],niches:[...(b&&b.niches||[])],facts:structuredClone(b&&b.facts||{}),nonprofit:!!(b&&b.nonprofit_claimed),hours:b&&b.open_hours?structuredClone(b.open_hours):null,pin:null};
 for(const q of [...Object.values(PF.SETS).flat(),...PF.COVER])if(!q.options.length)S.f['q_'+q.id]=S.biz.facts[q.id]??'';
 for(const x of PF.DECLARATIONS)S.ok['d_'+x.id]=false;
 S.blangs=b?[...b.langs]:[S.ui];S.err={};S.cshow=false;
 Object.assign(S.f,{bname:b?b.name:'',bcity:town?town.he:'',baddr:b&&b.address||'',bbio:b&&b.bio||'',bphone:b&&b.phone?b.phone.replace(/^\+972/,'0'):S.user&&!b?S.user.phone.replace(/^\+972/,'0'):'',cname:'',oname:'',rnote:'',brules:b&&b.house_rules||'',bmail:b&&b.private&&b.private.email||S.user&&S.user.email||'',breg:b&&b.private&&b.private.reg||'',dname:myOwn()});
}
const myOwn=()=>S.user?`${S.user.first} ${S.user.last}`.trim():'';
/* the answers on screen, with what was typed; answers of niches that were removed are dropped */
function factsNow(){
 const F={...S.biz.facts},mine=[...specialQs(S.biz),PF.MODE,...PF.COVER];if(S.biz.kind=='pt')delete F['team.size'];
 for(const q of mine)if(!q.options.length){const t=val('q_'+q.id);if(t)F[q.id]=q.type=='n'?Math.min(9999,parseInt(t,10)||0):t;else delete F[q.id]}
 for(const k in F)if(PF.question(k)&&!mine.some(q=>q.id==k))delete F[k];
 return F;
}
function saveFacts(){
 const qs=S.scr=='p-cover'?PF.COVER:specialQs(S.biz);S.biz.facts=factsNow();
 if(!check(Object.fromEntries(qs.map(q=>['q_'+q.id,q.must&&!PF.answered(S.biz.facts[q.id])?'צריך לענות כדי להמשיך':'']))))return;
 if(!S.user)return toast('זו תצוגה לדוגמה. נרשמים כדי לשמור',true);
 S.busy='facts';render();native({type:'business:facts',id:S.biz.id,facts:{facts:S.biz.facts,...(S.scr=='p-cover'?{rules:val('brules')}:{})}});
}
function signAll(){
 if(!check({...Object.fromEntries(PF.DECLARATIONS.map(x=>['d_'+x.id,S.ok['d_'+x.id]?'':'צריך לאשר כדי להמשיך'])),dname:val('dname').length>1?'':'כתבו את השם שלכם כחתימה'}))return;
 if(!S.user)return toast('זו תצוגה לדוגמה. נרשמים כדי לשמור',true);
 S.busy='facts';render();native({type:'business:sign',id:myBiz().id,version:PF.DECL_VERSION,items:PF.DECLARATIONS.map(x=>x.id),name:val('dname')});
}
/* Each section checks only what it shows. The rest is saved as it was; the checklist says what is still missing. */
function saveBiz(){
 const on=(...l)=>[...l,'s-edit'].includes(S.scr),staff=S.scr=='s-edit',need=k=>val(k)?'':'שדה חובה',info=on('join','p-info'),place=on('join','p-where');
 if(!check({bname:info?need('bname'):'',bkind:info&&!S.biz.kind?'בחרו אחת מהאפשרויות':'',niche:info&&!S.biz.niches.length?'בחרו לפחות תחום אחד':'',bmail:S.scr=='p-info'&&!EMAIL.test(val('bmail'))?'כתבו כתובת מייל מלאה':'',breg:S.scr=='p-info'&&!PF.validId(val('breg'))?'המספר לא נכון. בדקו שוב':'',bphone:info&&!(staff&&!val('bphone'))&&!phoneNumber(val('bphone'))?'כתבו מספר טלפון מלא':'',...(place&&!staff?badPlace():{bcity:place?badTown('bcity'):'',baddr:place&&!online()?need('baddr'):''}),
  bbio:S.scr=='p-bio'&&val('bbio').length<BIO_MIN?`כתבו לפחות ${BIO_MIN} תווים`:''}))return;
 if(!S.user)return toast('זו תצוגה לדוגמה. נרשמים כדי לשמור',true);
 S.busy='biz';render();
 const old=(S.places||[]).find(b=>b.id==S.biz.id)||(S.user.business&&S.user.business.id==S.biz.id?S.user.business:null);
 const moved=!old||old.city!=val('bcity')||(old.address||'')!=(online()?'':val('baddr'))||old.lat==null,at=S.biz.pin||(moved?null:{lat:old.lat,lng:old.lng});
 const phone=phoneNumber(val('bphone'));
 native({type:'business:save',point:at,business:{id:S.biz.id,name:val('bname'),kind:S.biz.kind,cat:S.biz.cats[0]||'other',cats:S.biz.cats.length?S.biz.cats:['other'],city:val('bcity'),address:!online()&&val('baddr')||null,bio:val('bbio')||null,langs:S.blangs,open_hours:S.biz.hours,...(phone?{phone}:{})},
  ...(info||place?{facts:{niches:S.biz.niches,nonprofit:S.biz.nonprofit,...(staff?{}:{facts:factsNow(),owner:myOwn(),email:val('bmail')||S.user.email,reg:val('breg').replace(/\D/g,'')})}}:{})});
}
/* the business whose photos and certificates are on screen: one's own, or the one staff opened */
const picsBiz=()=>S.scr=='s-edit'?(S.places||[]).find(b=>b.id==S.biz.id):myBiz();
function setPhotos(photos,add=[]){
 S.sheet='';if(!S.user)return toast('זו תצוגה לדוגמה. נרשמים כדי לשמור',true);
 S.busy='photos';render();native({type:'business:photos',id:picsBiz().id,photos,add});
}
function openMember(i){
 const m=(picsBiz().team||[])[i];S.member=m?i:-1;S.mphoto=m&&m.photo||'';S.mcoach=m?isCoach(m):true;S.mcert=null;S.cshow=false;S.err={};
 const own=!m&&S.scr=='p-team'&&!(picsBiz().team||[]).length; /* the first profile is the owner's */
 if(own)S.mcoach=false;
 const who=PF.nameParts(m?m.name:own?myOwn():'');
 Object.assign(S.f,{mfirst:who.first,mlast:who.last,mrole:m?m.role:own?tr('בעלים'):'',mabout:m&&m.about||'',mcname:''});S.sheet=memberSheet();
}
function setTeam(team,paper=null){
 if(!S.user){S.sheet='';return toast('זו תצוגה לדוגמה. נרשמים כדי לשמור',true)}
 const was=(picsBiz().team||[])[S.member],gone=was&&was.photo&&!team.some(m=>m.photo==was.photo)?was.photo:null;
 const goneFiles=was&&!team.some(m=>m.id==was.id)?certsOf(picsBiz(),was).map(c=>c.path).filter(Boolean):[];
 S.busy='team';S.sheet=memberSheet();render();native({type:'business:team',id:picsBiz().id,team,gone,paper,goneFiles});
}
/* crypto.randomUUID is not there on a page without an address, like the one in the app */
const newId=()=>[...crypto.getRandomValues(new Uint8Array(16))].map((n,i)=>(i==6?n&15|64:i==8?n&63|128:n).toString(16).padStart(2,'0')).join('').replace(/^(.{8})(.{4})(.{4})(.{4})/,'$1-$2-$3-$4-');
const allCerts=()=>[...((myBiz()||{}).certificates||[]),...(S.places||[]).flatMap(b=>b.certificates||[])];
function saveMember(){
 const was=(picsBiz().team||[])[S.member],id=was&&was.id||newId(),cert=S.mcoach&&S.mcert;
 S.err=Object.fromEntries(['mfirst','mlast','mrole',...(cert?['mcname']:[])].filter(k=>!val(k)).map(k=>[k,'שדה חובה']));
 if(S.mcoach&&!cert&&!(was&&certsOf(picsBiz(),was).length))S.err.mcert='צריך לצרף תעודה כדי להוסיף מאמן/ת';
 if(Object.keys(S.err).length){S.sheet=memberSheet();return render()}
 const team=[...(picsBiz().team||[])];team[S.member<0?team.length:S.member]={id,name:`${val('mfirst')} ${val('mlast')}`,role:val('mrole'),about:val('mabout')||null,photo:S.mphoto||null,coach:S.mcoach};
 setTeam(team,cert?{kind:'coach',member:id,name:val('mcname'),shown:S.cshow,...cert}:null);
}
document.addEventListener('click',e=>{
 const st=e.target.closest('[data-stop]'),a=e.target.closest('[data-act],[data-go],[data-place]');if(!a)return;
 if(['p-preview','p-service'].includes(S.scr)&&['ask','bookpt','rate','save1','shareplace','onmap'].includes((a.dataset.act||'').split(':')[0]))return toast('זו תצוגה מקדימה. אצל המתאמנים הכפתור עובד');
 if(a.dataset.place){S.place=a.dataset.place;S.group=0;return go('t-place')}
 if(a.dataset.go){if(/auth$/.test(a.dataset.go))S.role=S.side=a.dataset.go[0];const to=a.dataset.go;return go(S.user&&/auth$/.test(to)?S.role=='p'?partnerStart():traineeStart():to)}
 if(st&&a.dataset.act=='close'&&a.contains(st))return;
 const[k,v,w]=a.dataset.act.split(':');
 if(k=='close'){S.sheet=''}
 else if(k=='ui'){S.ui=v;S.uiPicked=true;if(!S.langsSet)S.langs=[v];S.sheet='';savePrefs();if(S.user)native({type:'news:load',lang:v})}
 else if(k=='uis')S.sheet=uiSheet();
 else if(k=='notif'){openNews();if(S.user)native({type:'news:load',lang:S.ui})}
 else if(k=='newson'||k=='newsoff'){if(!inApp()||WEB)return toast('ההתראות פועלות באפליקציה');return native({type:k=='newson'?'news:on':'news:off',lang:S.ui})}
 else if(k=='newslater')S.sheet='';
 else if(k=='newswrite'){S.err={};S.sheet=writeSheet()}
 else if(k=='nlang'){S.nlang=v;S.err={};S.sheet=writeSheet()}
 else if(k=='newscheck')return checkNews();
 else if(k=='newssend')return sendNews();
 else if(k=='langs')S.sheet=langSheet();
 else if(k=='badge')S.sheet=badgeSheet(BADGES.find(b=>b.id==v));
 else if(k=='lang'){S.langs=toggle(S.langs,v);S.langsSet=true;savePrefs();if(S.sheet)S.sheet=langSheet()}
 else if(k=='blang')S.blangs=toggle(S.blangs,v);
 else if(k=='back'){if(S.scr=='join'&&S.step){S.step--;S.err={}}else if(S.scr=='join'&&S.user)return logout();else return go(hist.pop()||v,true)}
 else if(k=='login')return login(v);
 else if(k=='logout')return logout();
 else if(k=='side'){hist.pop();S.err={};return start(v)}
 else if(k=='signup')S.sheet=signupSheet();
 else if(k=='join'){S.role=S.side=v;savePrefs();return go('join')}
 else if(k=='next')return nextStep();
 else if(k=='town')return pickTown(v,w);
 else if(k=='share')return shareLocation(!S.share);
 else if(k=='way'){S.way=v;S.err={}}
 else if(k=='sendcode')return sendCode();
 else if(k=='codeok')return confirmCode();
 else if(k=='mail')return mailForm();
 else if(NOTES[k]&&!(k=='invite'&&S.user))S.sheet=NOTES[k]();
 else if(k=='invite')return share(`${tr('בואו להתאמן איתי ב-Fitdar. עם הקוד שלי שנינו מקבלים ₪20 קרדיט אחרי האימון הראשון שלכם.')}\n${S.user.friendCode}\nhttps://fitdar-il.vercel.app`);
 else if(k=='shareplace'){const p=placeOf(S.place);return share(`${p.live?p.biz.name:tr(p.name)} · ${tr(p.cat)}\nFitdar: https://fitdar-il.vercel.app`)}
 else if(PICK[k]){S.picked=k;S.sheet=PICK[k]()}
 else if(k=='saveprefs')return savePicks();
 else if(k=='loc'){if(v=='off'&&S.user&&!(S.user.city&&S.user.address))return toast('כדי לכבות את המיקום, הוסיפו קודם כתובת בפרטים שלכם',true);if(!inApp())return toast('המיקום פועל באפליקציה באייפון');return native({type:'location:mode',mode:v})}
 else if(k=='locset')return native({type:'location:settings'});
 else if(k=='reload'){S.places=undefined;loadPlaces()}
 else if(k=='save1'){S.saved=S.saved.includes(v)?S.saved.filter(x=>x!=v):[...S.saved,v];savePrefs()}
 else if(k=='route')return openPage(`https://maps.apple.com/?daddr=${v}`);
 else if(k=='onmap'){S.query='';S.tab='all';S.pin=v;return go('t-map')}
 else if(k=='pdetails')return go(S.user?'t-details':'p-auth');
 else if(k=='editbiz'){editBiz(v=='new'?null:S.places.find(b=>b.id==v));if(v=='new')S.f.bcity='';return go('s-edit')}
 else if(k=='publish'||k=='unpublish')return native({type:'business:publish',id:v,published:k=='publish'});
 else if(k=='pause')S.sheet=pauseSheet(v);
 else if(k=='pauseok'||k=='reopen')return setPaused(v,k=='pauseok');
 else if(k=='bizok')return saveBiz();
 else if(k=='niche')pickNiche(v);
 else if(k=='npo')S.biz.nonprofit=!S.biz.nonprofit;
 else if(k=='tsize'){const has=S.scr=='p-team'?(myBiz().team||[]).length:1,n=Math.max(1,has,Math.min(TEAM_MAX,(S.biz.facts['team.size']||has||1)+ +v));S.biz.facts['team.size']=n;if(S.scr=='p-team'&&myBiz()){(myBiz().facts??={})['team.size']=n;if(S.user){clearTimeout(S.tsave);S.tsave=setTimeout(()=>native({type:'business:facts',id:myBiz().id,facts:{facts:myBiz().facts}}),900)}}}
 else if(k=='fact'){const F=S.biz.facts,q=PF.question(v);delete S.err['q_'+v];if(!q||q.type=='m'){const L=F[v]||[],n=L.includes(w)?L.filter(x=>x!=w):[...L,w];if(n.length)F[v]=n;else delete F[v]}else if(F[v]===w)delete F[v];else F[v]=w}
 else if(k=='factsok')return saveFacts();
 else if(k=='signok')return signAll();
 else if(k=='cat'){S.biz.cats=S.biz.cats.includes(v)?S.biz.cats.filter(x=>x!=v):[...S.biz.cats,v];delete S.err.cats}
 else if(k=='geopin'){if(!inApp())return toast('המיקום פועל באפליקציה באייפון');S.busy='pin';native({type:'location:pin'})}
 else if(k=='bizsend'){S.busy='send';native({type:'business:submit'})}
 else if(k=='approve'||k=='sendback'){const ok=k=='approve';S.err=ok||val('rnote')?{}:{rnote:'כתבו לשותף מה חסר'};if(S.err.rnote)return render();S.busy='review';native({type:'business:review',id:v,ok,note:ok?'':val('rnote')})}
 else if(k=='photo')S.sheet=photoSheet(+v);
 else if(k=='photomain'){const P=[...picsBiz().photos];return setPhotos([...P.splice(+v,1),...P])}
 else if(k=='photooff')return setPhotos(picsBiz().photos.filter((_,i)=>i!=+v));
 else if(k=='seecert'){const c=allCerts().find(c=>c.id==v);if(c&&c.path)native({type:'cert:open',id:v,path:c.path});return}
 else if(k=='certok'){S.busy='cert';native({type:'cert:verify',id:v})}
 else if(k=='certoff'){const c=allCerts().find(c=>c.id==v);S.busy='cert';native({type:'cert:remove',id:v,path:c.path})}
 else if(k=='certshow'){if(S.busy)return;S.busy='cert';native({type:'cert:show',id:v,shown:!allCerts().find(c=>c.id==v).shown})}
 else if(k=='cshow'){S.cshow=!S.cshow;if(S.sheet)S.sheet=memberSheet()}
 else if(k=='mcoach'){S.mcoach=!S.mcoach;delete S.err.mcert;S.sheet=memberSheet()}
 else if(k=='safety')S.sheet=safetySheet(false);
 else if(k=='service'){S.svc=v;return go(S.scr=='p-preview'?'p-service':'t-service')}
 else if(k=='bookpt'){S.ok.safe=false;S.err={};S.sheet=safetySheet(true)}
 else if(k=='safeok'){S.err=S.ok.safe?{}:{safe:'צריך לאשר כדי להמשיך'};if(S.ok.safe)return go('t-ask');S.sheet=safetySheet(true)}
 else if(k=='ask')return go('t-ask');
 else if(k=='askday')S.ask.day=+v;
 else if(k=='askslot')S.ask.slot=+v;
 else if(k=='askgift')S.ask.gift=!S.ask.gift;
 else if(k=='usegift'){if(!S.user)return go('t-search');S.place=bookingOnPage().business_id;return go('t-place')}
 else if(k=='asksend')return sendAsk();
 else if(k=='introok')return sendAsk(true);
 else if(k=='introsave')return saveIntro();
 else if(k=='afterintro'){const b=bookingOnPage();S.place=b.business_id;S.svc=b.listing_id;return go('t-ask')}
 else if(k=='booking'){S.bk=v;return go('t-ticket')}
 else if(k=='bkload'){S.book[bookSide()]=undefined;loadBookings()}
 else if(k=='call')return S.user?openPage(`tel:${v}`):toast('זה עסק לדוגמה. בעסק אמיתי הכפתור מתקשר');
 else if(k=='bkcancel')S.sheet=stateOf(bookingOnPage())=='pending'?cancelSheet('לבטל את הבקשה?','העסק יקבל על כך הודעה.','bkcancelok','ביטול הבקשה'):cancelSheet('לבטל את ההזמנה?','העסק יקבל על כך הודעה. ביטול פחות מ-8 שעות לפני האימון נחשב ביטול מאוחר.','bkcancelok','ביטול ההזמנה');
 else if(k=='bkcancelok'){const b=bookingOnPage();S.sheet='';if(!S.user){S.book.t=[{...b,status:'cancelled'}];S.bk=b.id;return toast('ההזמנה בוטלה')}S.busy='cancel';native({type:'booking:cancel',id:b.id})}
 else if(k=='bkyes')return approve(v);
 else if(k=='whenok')return sendWhen();
 else if(k=='bkno')return answer(v,false);
 else if(k=='bkoff'){const b=S.book[bookSide()].find(b=>b.id==v);S.wd={b,offer:b.gift||!sellsSessions(b)?'none':''};S.sheet=withdrawSheet()}
 else if(k=='wdoffer'){S.wd.offer=v;S.sheet=withdrawSheet()}
 else if(k=='wdok')return withdraw();
 else if(k=='pushon')return native({type:'push:allow',lang:S.ui});
 else if(k=='rate'){const mine=((S.reviews||{}).list||[]).find(x=>x.mine);S.stars=mine?mine.stars:0;S.f.rtext=mine&&mine.body||'';S.ok.trained=!!mine;S.err={};S.sheet=rateSheet()}
 else if(k=='stars'){S.stars=+v;delete S.err.stars;S.sheet=rateSheet()}
 else if(k=='rateok'){
  S.err={...(S.stars?{}:{stars:'בחרו כמה כוכבים'}),...(S.ok.trained?{}:{trained:S.scr=='t-ticket'?'צריך לאשר כדי להמשיך':'רק מי שהתאמן כאן יכול לדרג'})};
  if(!S.err.stars&&!S.err.trained){S.busy='rate';native({type:'reviews:save',business:bizOnPage().id,stars:S.stars,body:val('rtext')})}
  S.sheet=rateSheet();
 }
 else if(k=='unrate')return native({type:'reviews:remove',business:bizOnPage().id});
 else if(k=='hours')S.biz.hours=S.biz.hours?null:DAY_NAMES.map((_,i)=>i==6?null:['08:00',i==5?'14:00':'20:00']);
 else if(k=='hday')S.biz.hours[v]=S.biz.hours[v]?null:['08:00','20:00'];
 else if(k=='addtime'){if(!S.stimes.some(t=>t.day==S.tday&&t.at==S.tat))S.stimes=[...S.stimes,{day:S.tday,at:S.tat}].sort((x,y)=>x.day-y.day||mins(x.at)-mins(y.at));S.sheet=svcSheet()}
 else if(k=='offtime'){S.stimes.splice(+v,1);S.sheet=svcSheet()}
 else if(k=='forgot')return forgotPass();
 else if(k=='newpass')return newPass();
 else if(k=='details')return sendDetails();
 else if(k=='plan'){S.plan=v;return go('t-join')}
 else if(k=='group')S.group=+v;
 else if(k=='joinok'){if(check({join:S.ok.join?'':'צריך לאשר כדי להמשיך'})){S.ok.join=false;S.scr='t-home';hist.length=0;go('t-joined')}return}
 else if(k=='leave'){go('t-home');return toast('הליווי בוטל. לא יהיו חיובים נוספים')}
 else if(k=='fees')S.sheet=feeSheet();
 else if(k=='contact')S.sheet=contactSheet();
 else if(k=='mailus')return openPage(`mailto:${MAIL}?subject=Fitdar`);
 else if(k=='member')openMember(v=='new'?-1:+v);
 else if(k=='memberok')return saveMember();
 else if(k=='memberfirst'){const L=[...picsBiz().team];return setTeam([...L.splice(S.member,1),...L])}
 else if(k=='memberoff')return setTeam(picsBiz().team.filter((_,i)=>i!=S.member));
 else if(k=='svc')openService(v);
 else if(k=='svcload')loadServices();
 else if(k=='smode'){S.smode=v;S.sheet=svcSheet()}
 else if(k=='skind'){S.skind=v;S.err={};S.sheet=svcSheet()}
 else if(k=='svcok')return saveService();
 else if(k=='svcoff')return removeService();
 else if(k=='legal'){S.prev=S.sheet;S.sheet=legalSheet(v)}
 else if(k=='keep'){S.busy='keep';S.sheet=keepSheet();native({type:'account:keep'})}
 else if(k=='payload'){enter('t-pay')}
 else if(k=='addcard')S.sheet=addCardSheet();
 else if(k=='card')S.sheet=cardSheet(S.pay.cards.find(c=>c.id==v));
 else if(k=='cardmain'||k=='cardoff')return changeCard(k,v);
 else if(k=='inv')S.sheet=invSheet(S.pay.invoices.find(i=>i.id==v));
 else if(k=='invpdf')return savePdf(S.pay.invoices.find(i=>i.id==v));
 else if(k=='sport'||k=='goal'){const l=k+'s';if(k=='goal'&&!S.goals.includes(v)&&S.goals.length==3)return toast('אפשר לבחור עד 3 מטרות',true);S[l]=S[l].includes(v)?S[l].filter(x=>x!=v):[...S[l],v];if(S.sheet)S.sheet=PICK[l]()}
 else if(k=='dev'){openDev(v)}
 else if(k=='devok'||k=='devoff'||k=='devsync'){
  if(!inApp())return toast('החיבור פועל באפליקציה');
  S.sheet='';
  if(k=='devok'){if(S.wbusy)return;S.wbusy=v;native({type:'wearables:connect',id:v})}
  else if(k=='devoff')native({type:'wearables:disconnect',id:v});
  else native({type:'wearables:refresh'});
 }
 else if(k=='tab')S.tab=v;
 else if(k=='win')S.win=+v;
 else if(k=='del'){S.prev='';S.f.del='';S.err={};S.sheet=delSheet(v)}
 else if(k=='delok'){
  S.err=(S.f.del||'').trim().toLowerCase()==tr('מחיקה').toLowerCase()?{}:{del:'כדי למחוק צריך לכתוב את המילה כאן'};
  if(!S.err.del){if(!S.user){S.sheet='';return toast('זו תצוגה לדוגמה, אין חשבון למחוק',true)}S.busy='del';native({type:'account:delete'})}
  S.sheet=delSheet(v);
 }
 else if(k=='terms'){S.prev=S.sheet;S.sheet=termsSheet()}
 else if(k=='close2'){S.sheet=S.prev||'';S.prev=''}
 else if(k=='quick'){S.q=v;S.sheet=quickSheet(v)}
 else if(k=='quickok'){const n=NOW.find(x=>x.p==S.q);return askSample(n.p,{service:n.what,price_agorot:n.price*100,starts_at:new Date(timeOf(today()+mins(n.start)*MIN)).toISOString()})}
 else if(k=='booksample')return askSample('galim',{price_agorot:v*100,starts_at:new Date(timeOf(today()+S.day*DAY_MS+mins(SLOTS[S.slot][0])*MIN)).toISOString()});
 else if(k=='pick')S.place=v;
 else if(k=='day')S.day=+v;
 else if(k=='slot')S.slot=+v;
 else if(k=='payby'){S.payBy=v;if(S.sheet){const {p,l}=askedService();S.sheet=introSheet(p,l)}}
 else if(k=='pass')S.pass=+v;
 else if(k=='period')S.period=v;
 else if(k=='how')S.how=!S.how;
 else if(k=='mfilter')S.sheet=periodSheet();
 else if(k=='mper')Object.assign(S,{mper:v,mmax:30,sheet:''});
 else if(k=='mdates'){const [a,b]=['mfrom','mto'].map(id=>document.getElementById(id).value);if(!a||!b)return toast('בחרו שני תאריכים',true);Object.assign(S,{mper:'custom',mrange:[a,b].sort(),mmax:30,sheet:''})}
 else if(k=='mmore')S.mmax+=50;
 else if(k=='cust')S.cust=v;
 else if(k=='visit'){S.visit=S.book[bookSide()].find(b=>b.id==v);S.f.vcode='';S.err={};S.sheet=visitSheet()}
 else if(k=='visitok')return giveCode();
 else if(k=='camera')return inApp()?native({type:'scan:open',words:{hint:tr('כוונו את המצלמה לברקוד של הלקוח'),close:tr('סגירה'),denied:tr('כדי לסרוק, צריך לאשר לאפליקציה להשתמש במצלמה. אפשר גם להקליד את הקוד.'),settings:tr('פתיחת ההגדרות')}}):toast('המצלמה פועלת באפליקציה באייפון. כאן מקלידים את הקוד');
 else if(k=='month')S.sheet=monthSheet(S.book[bookSide()].find(b=>b.id==v));
 else if(k=='monthok')return confirmMonth(v);
 else if(k=='noshow'){S.noshow=true;return toast('סומן לא הגיע. אמל חויב ₪220, והסכום יועבר אליכם')}
 else if(k=='biz')S.biz.kind=v;
render();
});
document.addEventListener('input',e=>{
 if(e.target.id=='rd'){S.km=+e.target.value;document.getElementById('km').textContent=S.km}
 if(e.target.id=='sq'){S.query=e.target.value;const r=document.getElementById('res');r.innerHTML=results();translate(r);const m=document.getElementById('picked');if(m){m.innerHTML=picked();translate(m)}syncMap()}
 if(e.target.dataset.town){const k=e.target.dataset.town,t=TOWNS.find((_,i)=>TOWN_KEYS[i].includes(plain(e.target.value)));S.typed[k]=e.target.value;setTown(k,t?t.he:'');showTowns(e.target)}
 if(e.target.id=='niq')showNiches(e.target);
 if(e.target.id=='askat')S.ask.at=e.target.value;
 if(e.target.id=='tday')S.tday=+e.target.value;
 if(e.target.id=='tat')S.tat=e.target.value;
 if(e.target.id=='until'){S.until=e.target.value;const n=document.getElementById('now');n.innerHTML=S.places&&S.places.length?nowResults():placesState();translate(n)}
 if(e.target.dataset.hr&&e.target.value){const[d,i]=e.target.dataset.hr.split(':');S.biz.hours[d][i]=e.target.value}
 const k=e.target.dataset.f;if(k){S.f[k]=e.target.value;if(S.err[k]){delete S.err[k];e.target.removeAttribute('aria-invalid');document.getElementById('e-'+k)?.remove()}}
});
document.addEventListener('focusin',e=>{if(e.target.id=='niq')showNiches(e.target)});
/* the return key goes on to the next page */
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&S.scr=='join'&&!S.sheet&&e.target.matches('input[data-f]')){e.preventDefault();e.target.blur();nextStep()}});
document.addEventListener('change',e=>{
 const k=e.target.dataset.ok;if(k){S.ok[k]=e.target.checked;if(S.err[k]){delete S.err[k];e.target.closest('label').querySelector('.ferr')?.remove()}}
 if('photo' in e.target.dataset&&e.target.files[0])readPhoto(e.target.files[0],e.target.dataset.photo=='now');
 if(e.target.dataset.pic&&e.target.files.length)addPictures(e.target.dataset.pic,[...e.target.files]);
});

/* ---------- link to the iPhone app (App.tsx) ---------- */
const inApp=()=>!!window.ReactNativeWebView;
function native(m){if(inApp())window.ReactNativeWebView.postMessage(JSON.stringify(m))}
function openPage(url){if(inApp())native({type:'open',url});else open(url,'_blank','noopener')}
/* true when the app can do it; otherwise says so */
function needsApp(){if(inApp())return true;toast('הכניסה פועלת באפליקציה באייפון',true);return false}
function login(provider){
 if(S.busy||!check(mustAgree())||!needsApp())return;
 S.busy=provider;render();native({type:'auth:login',provider});
}
const EMAIL=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const val=k=>(S.f[k]||'').trim();
/* check(): shows what is missing next to each field, true when all is well */
function check(errors){S.err=Object.fromEntries(Object.entries(errors).filter(([,v])=>v));render();const first=phone.querySelector('.ferr');first?.scrollIntoView({block:'center'});return !first}
const badEmail=()=>EMAIL.test(val('email'))?'':'כתבו כתובת מייל מלאה';
const badPass=k=>(S.f[k]||'').length>=8?'':'לפחות 8 תווים';
/* welcome: which side of the app. One account works for both, so what was picked just now always wins. */
function start(role){
 S.role=S.side=role;S.sheet='';savePrefs();
 if(!S.user)return go(role+'-auth');
 go(role=='t'?traineeStart():partnerStart());
}
const partnerStart=()=>S.user.business?'p-home':S.user.staff?'s-list':WEB?'p-none':'join';
function mailForm(){
 if(!check({email:badEmail(),pass:S.f.pass?'':'כתבו את הסיסמה',...mustAgree()})||!needsApp())return;
 S.busy='mail';render();native({type:'auth:password',email:val('email'),password:S.f.pass});
}
function sendCode(){
 if(S.sheet)S.sheet='';if(!check({email:badEmail(),...mustAgree()})||!needsApp())return;
 S.code={email:val('email')};S.f.code='';S.busy='code';render();native({type:'auth:sendcode',email:S.code.email});
}
function shareLocation(on){
 S.share=on;S.err={};if(on!=(S.loc.mode!='off'))native({type:'location:mode',mode:on?'live':'off'});render();
}
function confirmCode(){
 const e=/^\d{6,10}$/.test(val('code'))?'':'כתבו את כל הקוד מהמייל';S.err=e?{code:e}:{};
 if(!e){S.busy='code';native({type:'auth:code',email:S.code.email,code:val('code')})}
 S.sheet=codeSheet();render();
}
function share(message){if(inApp())return native({type:'share',message});if(navigator.share)navigator.share({text:message}).catch(()=>{})}
/* the sheets of the profile: sports, goals, location and distance */
function savePicks(){
 S.sheet='';
 if(!S.user)return render();
 loadPlaces();render();native({type:'account:training',training:training()});
}
const training=()=>({city:S.city,sports:S.sports,goals:S.goals,km:S.km});
function forgotPass(){if(!check({email:badEmail()})||!needsApp())return;S.busy='mail';S.reset=true;render();native({type:'auth:forgot',email:val('email')})}
function newPass(){const e=badPass('newpass');S.err=e?{newpass:e}:{};if(!e){S.busy='mail';native({type:'auth:newpassword',password:S.f.newpass})}S.sheet=passSheet();render()}
/* 050-1234567, 9725..., +44...: kept as +country number, '' when it is not a phone number */
function phoneNumber(t){const d=t.replace(/[^\d+]/g,'');return /^0\d{8,9}$/.test(d)?'+972'+d.slice(1):/^972\d{8,9}$/.test(d)?'+'+d:/^\+[1-9]\d{7,14}$/.test(d)?d:''}
const whoErrors=()=>({...Object.assign({},...(S.role=='p'?['name','email']:['photo','name','email','phone','where']).map(k=>STEP[k][3]())),phone:phoneNumber(val('phone'))?'':'כתבו מספר טלפון מלא'});
function sendDetails(){
 if(!check(whoErrors()))return;
 if(!S.user)return toast('זו תצוגה לדוגמה. נרשמים כדי לשמור',true);
 postDetails();
}
function postDetails(){
 S.busy='details';render();
 native({type:'account:details',details:{first:val('first'),last:val('last'),phone:phoneNumber(val('phone')),email:val('email'),city:val('city'),address:val('addr'),shareLocation:S.share,bio:val('bio'),friendCode:S.scr=='join'&&S.role=='t'?val('friend'):'',photo:S.f.photo?S.f.photo.split(',')[1]:null}});
}
/* Makes a picked picture small enough to upload quickly: a square for a profile, otherwise as it was framed. */
function shrink(file,max,square){return new Promise((ok,no)=>{
 const img=new Image(),url=URL.createObjectURL(file);
 img.onload=()=>{const side=Math.min(img.width,img.height),w=square?side:img.width,h=square?side:img.height,k=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);
  c.getContext('2d').drawImage(img,(img.width-w)/2,(img.height-h)/2,w,h,0,0,c.width,c.height);URL.revokeObjectURL(url);ok(c.toDataURL('image/jpeg',.85))};
 img.onerror=()=>{URL.revokeObjectURL(url);no()};
 img.src=url;
})}
const badPicture=()=>toast('לא הצלחנו לפתוח את התמונה. נסו תמונה אחרת',true);
const bytesOf=dataUrl=>dataUrl.split(',')[1];
function readPhoto(file,save){
 shrink(file,640,true).then(photo=>{
  if(save){S.busy='photo';render();return native({type:'account:photo',photo:bytesOf(photo)})}
  S.f.photo=photo;delete S.err.photo;render()},badPicture);
}
/* pictures of the business, of one service, or of a certificate */
function addPictures(what,files){
 if(!S.user&&what!='service'&&what!='member')return toast('זו תצוגה לדוגמה. נרשמים כדי לשמור',true);
 if(/^(m?cert|paper-)/.test(what))return addPaper(what,files[0]);
 const photos=what=='photos'?picsBiz().photos||[]:[],pick=what=='photos'?files.slice(0,PHOTOS_MAX-photos.length):files.slice(0,1);
 Promise.all(pick.map(f=>shrink(f,what=='logo'?512:what=='member'?640:1400,what=='member'))).then(L=>{
  if(what=='service'){S.sphoto=L[0];S.sheet=svcSheet();return render()}
  if(what=='member'){S.mphoto=L[0];S.sheet=memberSheet();return render()}
  if(what=='photos')return setPhotos(photos,L.map(bytesOf));
  S.busy='logo';render();native({type:'business:logo',id:myBiz().id,photo:bytesOf(L[0])});
 },badPicture);
}
/* a certificate or a paper: a photo, or a PDF as it is. mcert waits for its member to be saved, the rest are sent at once */
const PDF_MAX=10*1024*1024;
const readPaper=f=>f.type!='application/pdf'?shrink(f,1800).then(u=>({data:bytesOf(u),ext:'jpg'})):new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok({data:bytesOf(r.result),ext:'pdf'});r.onerror=no;r.readAsDataURL(f)});
function addPaper(what,file){
 const name=what=='cert'?'cname':what=='paper-other'?'oname':'';
 if(name&&!val(name)){S.err={[name]:'כתבו קודם שם, ואז בחרו קובץ'};return render()}
 if(file.type=='application/pdf'&&file.size>PDF_MAX)return toast('הקובץ גדול מדי. אפשר עד 10MB',true);
 readPaper(file).then(p=>{
  if(what=='mcert'){S.mcert=p;delete S.err.mcert;S.sheet=memberSheet();return render()}
  const kind=what=='cert'?'coach':what.slice(6);S.busy='cert';S.upl=what;render();
  native({type:'cert:add',business:picsBiz().id,paper:{kind,member:null,name:name?val(name):kind,shown:kind=='coach'&&S.cshow,...p}});
 },()=>toast('לא הצלחנו לפתוח את הקובץ. נסו קובץ אחר',true));
}
function finishOnb(){
 savePrefs();if(!S.user)return go('t-home');
 S.busy='onb';render();native({type:'account:training',training:training()});
}
function setUser(u){
 const same=u&&S.user;S.user=u;
 if(!same){S.book=u?{}:{p:samplePartner()};S.bk='';S.pay=S.credits=S.sales=S.reviews=null;S.services=null;S.places=undefined}
 if(!u)S.news={on:false,denied:false,asked:true,news:[],seen:null};
 else if(!same)native({type:'news:load',lang:S.ui});
 if(u)Object.assign(S,{sports:u.sports,goals:u.goals,city:u.city,bio:u.bio,km:u.km||5,share:u.shareLocation});
}
function logout(){native({type:'auth:logout'});setUser(null);S.f={};S.ok={};S.busy='';S.code=null;S.saved=[];S.badges=[];S.role=S.side='';S.share=S.bizNew=false;S.typed={};S.bio='';Object.assign(S,SAMPLE_TRAINEE);savePrefs();go('welcome')}
/* where someone lands once we know who they are */
function arrive(){
 if(S.user.deletion){go('welcome');S.sheet=keepSheet();return render()}
 const role=S.role=WEB?'p':S.role||(S.user.business?'p':'t');savePrefs();
 go(role=='p'?partnerStart():traineeStart());
}
function changeCard(k,id){
 S.sheet='';S.payMsg=k=='cardmain'?'הכרטיס הראשי עודכן':'הכרטיס הוסר';
 if(S.user){native({type:k=='cardmain'?'pay:default':'pay:remove',id});return render()}
 if(k=='cardmain')S.pay.cards.forEach(c=>c.is_default=c.id==id);
 else S.pay.cards=S.pay.cards.filter(c=>c.id!=id);
 toast(S.payMsg);
}
const agorot=k=>Math.round(num(k)*100);
function openService(id){
 const x=id=='new'?{kind:'session'}:S.services.find(l=>l.id==id);if(!x)return;
 S.sid=x.id;S.skind=x.kind;S.smode=x.mode||'place';S.sphoto=x.photo||'';S.stimes=[...(x.times||[])];S.err={};
 Object.assign(S.f,{sname:x.name||'',sprice:x.price_agorot?x.price_agorot/100:'',ssessions:x.sessions||'',smonths:x.months||'',sgroup:x.group_size||'',sminutes:x.minutes||'',strial:x.trial_agorot?x.trial_agorot/100:'',splatform:x.platform||'',sabout:x.about||'',sinc:(x.includes||[]).join('\n')});
 for(const k in S.f)S.f[k]=String(S.f[k]??'');
 S.sheet=svcSheet();
}
function saveService(){
 const k=S.skind,course=k=='course',need=on=>on?'':'שדה חובה';
 S.err=Object.fromEntries(Object.entries({sname:need(val('sname')),sprice:need(num('sprice')),ssessions:course||k=='pass'?need(num('ssessions')):'',smonths:course?need(num('smonths')):''}).filter(([,v])=>v));
 if(Object.keys(S.err).length){S.sheet=svcSheet();return render()}
 const whole=(on,f)=>on&&num(f)?Math.max(1,Math.round(num(f))):null;
 const listing={id:S.sid||null,kind:k,name:val('sname'),price_agorot:agorot('sprice'),sessions:whole(course||k=='pass','ssessions'),months:whole(course||k=='pass','smonths'),group_size:whole(course||k=='session','sgroup'),minutes:whole(course||k=='session','sminutes'),times:course||k=='session'?S.stimes:[],trial_agorot:course&&num('strial')?agorot('strial'):null,platform:k=='online'&&val('splatform')||null,mode:k=='online'?'online':S.smode,photo:S.sphoto||null,about:val('sabout')||null,includes:val('sinc').split('\n').map(t=>t.trim().slice(0,100)).filter(Boolean).slice(0,12)};
 if(S.user){S.busy='svc';S.sheet=svcSheet();render();return native({type:'listings:save',business:S.biz.id,listing})}
 if(S.sid)S.services=S.services.map(x=>x.id==S.sid?listing:x);else S.services.push({...listing,id:String(Date.now())});
 S.sheet='';toast('נשמר');
}
function removeService(){
 S.sheet='';if(S.user){native({type:'listings:remove',business:S.biz.id,id:S.sid});return render()}
 S.services=S.services.filter(x=>x.id!=S.sid);toast('השירות הוסר');
}
function savePdf(i){
 if(!i.pdf_url)return toast('זו חשבונית לדוגמה. אחרי תשלום אמיתי אפשר להוריד',true);
 if(!inApp())return openPage(i.pdf_url);
 S.busy='pdf';S.payMsg='';S.sheet=invSheet(i);render();native({type:'pay:invoice',number:i.number,url:i.pdf_url});
}
const ERRORS={network:'אין חיבור לאינטרנט. נסו שוב',invalid_credentials:'המייל או הסיסמה לא נכונים',email_not_confirmed:'צריך לאשר קודם את המייל ששלחנו לכם',user_already_exists:'כבר יש חשבון עם המייל הזה. עברו לכניסה',
 weak_password:'הסיסמה קלה מדי לניחוש. בחרו אחרת',same_password:'זו הסיסמה הקודמת. בחרו אחרת',email_address_invalid:'כתבו כתובת מייל מלאה',email_address_not_authorized:'עוד אי אפשר לשלוח מיילים לכתובת הזו. נסו Google או Apple',
 over_email_send_rate_limit:'נשלחו יותר מדי מיילים. נסו שוב בעוד שעה',bad_link:'הקישור כבר לא תקף. בקשו קוד חדש למייל',otp_expired:'הקוד לא נכון, או שעבר הזמן שלו',over_request_rate_limit:'יותר מדי ניסיונות. נסו שוב בעוד כמה דקות',
 friend_code:'לא מצאנו קוד כזה. אפשר גם להשאיר ריק',address_not_found:'לא מצאנו את הכתובת במפה. בדקו רחוב, מספר ועיר',missing_details:'חסרים פרטים. בדקו את הטופס',
 papers_missing:'אי אפשר לפרסם: חסרות תעודות של מאמנים או מסמכים של העסק',too_many_files:'יש כבר יותר מדי קבצים. הסירו ישנים ונסו שוב',
 incomplete:'העסק כבר נשלח או מופיע באפליקציה, ולכן אי אפשר להשאיר את החלק הזה ריק',not_offered:'השירות הזה כבר לא מוצע',paused:'העסק לא מקבל לקוחות כרגע',short_code:'כתבו את כל 6 הספרות',bad_code:'הקוד לא נכון. בקשו מהלקוח לבדוק שוב',code_used:'הקוד הזה כבר נוצל',code_early:'מוקדם מדי. אפשר להזין את הקוד משעתיים לפני האימון',code_late:'עבר הזמן. אפשר להזין קוד עד יומיים אחרי האימון',credits_short:'אין מספיק קרדיט לכל המחיר. אפשר לשלם בכרטיס',credits_closed:'עוד אי אפשר לשלם בקרדיט',credits_monthly:'ליווי חודשי משלמים בכרטיס',used_up:'כל הכניסות בכרטיסייה או בקורס כבר נוצלו',too_many_codes:'יותר מדי קודים לא נכונים. נסו שוב בעוד 10 דקות',month_done:'החודש הזה כבר אושר',arrived:'אי אפשר לבטל אחרי שההגעה אושרה',no_intro:'המאמן עוד לא קבע מחיר לשיחת ההיכרות',intro_changed:'מחיר השיחה השתנה. בדקו את המחיר החדש ושלחו שוב',intro_waiting:'כבר ביקשתם שיחת היכרות עם המאמן הזה',intro_done:'כבר הייתה לכם שיחת היכרות. שלחו את הבקשה שוב',missing_note:'כתבו מתי נוח לכם, כדי שהמאמן יוכל להציע מועד',need_time:'בחרו יום ושעה',bad_time:'המועד הזה לא אפשרי. בחרו מועד אחר',too_soon:'זה מתחיל ממש עכשיו. בחרו מועד מאוחר יותר',already_booked:'כבר ביקשתם את המועד הזה',too_many:'יש לכם כבר 5 בקשות שמחכות לתשובה',full:'המועד הזה כבר מלא. בחרו אחר',too_late:'הזמן לתשובה עבר, או שההזמנה כבר בוטלה',offer_gone:'המתנה כבר נוצלה, או שהיא לא מתאימה לאימון הזה',own_business:'אי אפשר לכתוב ביקורת על העסק שלכם',
 staff_account:'חשבון צוות של Fitdar לא נמחק מכאן. פנו לבעלי החשבון'};
const errorText=(reason,provider)=>ERRORS[reason]||(provider?reason=='not_enabled'?`הכניסה עם ${provider} עדיין לא הופעלה`:`הכניסה עם ${provider} לא הצליחה. נסו שוב`:'משהו השתבש. נסו שוב');
/* new data must not wipe what someone is typing */
const typing=()=>/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
/* what may have changed while the app was in the background: only the business, so nothing they are typing is lost */
function refreshed(u){
 if(!u||!S.user||u.email!=S.user.email)return;
 const joined=!S.user.business&&u.business;S.user.business=u.business;
 if(joined&&(S.scr=='join'&&S.role=='p'||S.scr=='p-none')){S.busy=S.sheet='';S.bizNew=false;go(partnerStart());return toast('העסק שלכם כבר באפליקציה. עברו על הפרטים')}
 if(!u.business&&/^p-/.test(S.scr)&&!['p-profile','p-none'].includes(S.scr)){S.sheet='';return go('p-home')} /* disconnected: back to sign-up */
 if(S.scr=='p-home'&&!S.sheet)render();
}
function businessSaved({result,id,user}){
 S.busy='';if(user)setUser(user);
 if(result.status=='error'){if(S.sheet)S.sheet='';return toast(errorText(result.reason),true)}
 if(S.scr=='join'){S.bizNew=false;go(partnerStart());return}
 if(S.scr[0]=='p'){go(hist.pop()||'p-listing',true);return toast('נשמר')}
 const added=!S.biz.id&&S.scr=='s-edit';S.biz.id=id||S.biz.id;S.biz.pin=null;if(added)loadServices();
 toast(added?'נשמר. עכשיו מוסיפים אימונים, תעודות ומסמכים, ואז מפרסמים':'נשמר');
}
/* photos, certificates, sending for approval and our answer to it */
function partnerResult({action,result,user}){
 const stay=S.stay;S.busy='';S.stay=false;if(user)setUser(user);
 if(action=='business:team')S.sheet=result.status=='error'?memberSheet():'';
 else if(S.sheet&&/^cert:/.test(action))S.sheet=memberSheet(); /* a certificate changed from inside a profile */
 if(result.status=='error')return toast(errorText(result.reason),true);
 if(action=='cert:add'){S.f.cname=S.f.oname='';S.cshow=false}
 if(action=='business:pause'){return toast(PAUSED_SAID((S.scr=='s-edit'?picsBiz():S.user.business).paused))}
 if(action=='business:review')go('s-list',true);
 if(action=='business:facts'&&S.scr=='p-team')return render();
 if(stay)return toast('נשמר');
 if(action=='business:facts'||action=='business:sign'){go(hist.pop()||'p-listing',true);return toast(action=='business:sign'?'נחתם ונשמר':'נשמר')}
 toast({'business:logo':'הלוגו נשמר','business:photos':'התמונות עודכנו','business:team':'הצוות עודכן','cert:add':'הקובץ נוסף','cert:remove':'הקובץ הוסר','cert:verify':'המסמך אושר','cert:show':'נשמר','business:submit':'נשלח. נבדוק ונחזור אליכם','business:review':'נשמר. השותף רואה את זה באפליקציה'}[action]);
}
window.fitdarNative=m=>{
 if(m.type=='prefs:load'){if(m.prefs)loadPrefs(S.uiPicked?{...m.prefs,ui:S.ui}:m.prefs);return render()} /* a language picked just now wins */
 if(m.type=='bookings:state')return gotBookings(m);
 if(m.type=='booking:result')return bookingResult(m);
 if(m.type=='booking:open')return openBooking(m);
 if(m.type=='scan:code')return giveCode(m.code);
 if(m.type=='booking:ping')return loadBookings();
 if(m.type=='news:open'){if(S.user&&!typing()){openNews();render()}return}
 if(m.type=='news:state'){const open=S.sheet&&S.sheet==S.newsHtml;S.news=m.state;if(open){openNews();return render()}if(S.sheet||typing())return;if(['t-home','p-home','t-profile','s-list'].includes(S.scr))render();return askNews()}
 if(m.type=='news:result'){if(S.sheet!=S.newsHtml)S.sheet='';if(m.result=='denied'&&S.sheet!=S.newsHtml)openNews();return m.result=='denied'?render():toast({on:'ההתראות פועלות',off:'ההתראות כבויות',error:'משהו השתבש. נסו שוב'}[m.result],m.result=='error')}
 if(m.type=='news:sent'){S.busy='';if(!m.result.ok){S.sheet=sendSheet();return toast('ההודעה לא נשלחה. נסו שוב',true)}S.sheet='';for(const[k]of LANGS)S.f['nt_'+k]=S.f['nb_'+k]='';return toast(m.result.push?`נשלח ל-${m.result.phones} טלפונים, ומופיע באפליקציה`:'ההודעה מופיעה באפליקציה. התראות לטלפון עוד לא הופעלו',!m.result.push||!!m.result.failed)}
 if(m.type=='auth:session'){if(S.waking){S.waking=S.waking=='link'&&!m.user;render()}if(!m.user)return;setUser(m.user);if(S.scr=='welcome'||S.scr=='p-auth'&&WEB)arrive();return}
 if(m.type=='location:state'){const asked=m.state.denied&&!S.loc.denied,first=!!m.state.here!=!!S.loc.here,mode=m.state.mode!=S.loc.mode;S.loc=m.state;if(!S.loc.here)loadPlaces();
  if(S.sheet){if(S.picked=='area'&&S.sheet.includes('data-act="loc:')&&(mode||asked)){S.sheet=PICK.area();render()}return}
  if(asked&&S.share)S.share=false;
  if(['t-details','join'].includes(S.scr))return asked?render():undefined;
  if(first||S.scr=='t-map')render();return}
 if(m.type=='places:state'){S.places=m.places||(S.places||null);if(!S.sheet&&['t-home','t-search','t-map','t-now','t-saved','t-place','s-list','s-edit'].includes(S.scr)&&!typing())render();return}
 if(m.type=='places:center'){S.center[m.city]=m.point;if(!S.sheet&&['t-home','t-search','t-map','t-now','t-saved'].includes(S.scr)&&!typing())render();return}
 if(m.type=='map:pick'){S.pin=m.id;return ['t-map','t-search'].includes(S.scr)?render():undefined}
 if(m.type=='account:fresh')return refreshed(m.user);
 if(m.type=='business:saved')return businessSaved(m);
 if(m.type=='partner:result')return partnerResult(m);
 if(m.type=='cert:address'){const c=allCerts().find(c=>c.id==m.id);if(!m.ok||!c)return toast('לא הצלחנו לפתוח את הקובץ. נסו שוב',true);if(m.url){S.prev=S.sheet;S.sheet=certSheet(c,m.url);render()}return}
 if(m.type=='location:pin'){S.busy='';if(!m.point)return toast('לא הצלחנו לאתר את המיקום. בדקו שהמיקום פתוח ל-Fitdar',true);S.biz.pin=m.point;return render()}
 if(m.type=='sales:state'){S.sales=m.sales;return ['p-home','p-money'].includes(S.scr)&&!S.sheet?render():undefined}
 if(m.type=='credits:state'){S.credits=m.credits;S.payOpen=m.open;return (S.scr=='t-wallet'||S.scr=='t-ask'&&m.open)&&!S.sheet?render():undefined}
 if(m.type=='reviews:state'){S.reviews={biz:m.business,list:m.reviews};
  if(m.saved){S.busy='';if(m.result.status=='error'){S.sheet='';return toast(errorText(m.result.reason),true)}S.sheet='';return toast(m.saved=='removed'?'הביקורת נמחקה':'תודה! הביקורת פורסמה')}
  return ['t-place','p-preview'].includes(S.scr)&&!S.sheet?render():undefined}
 if(m.type=='wearables:state'){S.w=m.state;keepBadges();
  // Arrives whenever the app is reopened, so it must not wipe text someone is typing.
  const devOpen=S.sheet&&S.sheet==S.devHtml;
  if(devOpen)openDev(S.devId);
  if(devOpen||!S.sheet&&(['t-home','t-activity','t-badges','t-devices','t-profile'].includes(S.scr)||S.scr=='join'&&step()=='watch'))render();
  return}
 if(m.type=='wearables:result'){S.wbusy='';const n=DEV.find(d=>d.id==m.id).name;
  if(m.result=='waiting'){openDev(m.id);return render()}
  if(m.result=='soon'){openDev(m.id);return render()}
  return toast({on:`${n} מחובר`,cancelled:'החיבור בוטל',account:'נרשמים או נכנסים, ואז מחברים Garmin',still_on:`הניתוק מ-${n} לא הצליח. נסו שוב`,error:`החיבור ל-${n} לא הצליח. נסו שוב`}[m.result],!['on','cancelled'].includes(m.result))}
 if(m.type=='pay:state'){S.busy='';S.pay=m.payments;if(S.scr=='t-pay')render();return}
 if(m.type=='pay:done'){S.busy='';S.sheet='';return m.ok?S.payMsg?toast(S.payMsg):render():toast('משהו השתבש. נסו שוב',true)}
 if(m.type=='listings:state'){S.busy='';if(m.business!=S.biz.id)return;S.services=m.listings;if(S.scr[0]!='p'&&S.scr!='s-edit')return;
  if(m.saved&&m.ok)S.sheet='';else if(m.saved&&S.sheet)S.sheet=svcSheet();
  if(m.saved)return m.ok?toast(m.saved=='removed'?'השירות הוסר':'נשמר'):toast('משהו השתבש. נסו שוב',true);
  return typing()?undefined:render()}
 if(m.type=='account:result')return accountResult(m);
 if(m.type=='auth:result')return signInResult(m.result,m.provider);
};
function signInResult(r,provider){
 const reset=S.reset;S.busy='';S.reset=S.waking=false;
 if(r.status=='check_email'){S.f.pass='';S.sheet=mailSheet(reset);return render()}
 if(r.status=='code_sent'){S.toast='';S.sheet=codeSheet();return render()}
 if(r.status=='error'){if(S.code&&S.sheet)S.sheet=codeSheet();if(S.reset||!provider)S.busy='';return toast(errorText(r.reason,provider=='apple'?'Apple':provider&&'Google'),true)}
 if(r.status=='cancelled')return render();
 S.f.pass='';S.f.newpass='';setUser(r.user);S.code=null;
 if(r.status=='new_password'){S.sheet=passSheet();return render()}
 arrive();
}
function accountResult({action,result,user}){
 S.busy='';
 if(result.status=='error'){if(action=='account:delete')S.sheet='';if(action=='account:keep')S.sheet=keepSheet();return toast(errorText(result.reason),true)}
 if(action=='account:delete'){logout();return toast('החשבון יימחק תוך 30 יום. כניסה עד אז תאפשר לבטל')}
 const picked=S.scr=='join'&&{sports:S.sports,goals:S.goals}; /* chosen a page ago, saved at the end */
 if(user)setUser(user);
 if(action=='account:details'){
  if(S.scr=='join'){Object.assign(S,picked);S.f.photo=S.f.friend='';return S.role=='p'?saveBiz():forward()}
  go(hist.pop()||(S.role=='p'?'p-profile':'t-profile'),true);return toast('הפרטים נשמרו')}
 if(action=='account:photo')return toast('התמונה עודכנה');
 if(action=='account:training')return S.scr=='join'?go('t-home'):toast('נשמר');
 S.sheet='';arrive();toast('החשבון נשאר. המחיקה בוטלה');
}

/* side navigation */
const nav=document.getElementById('nav');let grp='';
nav.innerHTML=SCREENS.map(([id,l,g],i)=>{let h='';if(g!=grp&&i){grp=g;h=`<h2>${g=='מתאמנים'?'אפליקציית מתאמנים':'אפליקציית שותפים (נייד)'}</h2>`}else if(!i)grp=g;return h+`<button data-go="${id}"><span class="n">${i+1}</span>${l}</button>`}).join('');
function fromHash(){const h=location.hash.slice(1);S.scr=V[h]?h:'welcome';S.sheet='';render()}
addEventListener('hashchange',fromHash);
addEventListener('resize',()=>{if(S.scr=='t-map'&&wide()){S.scr='t-search';render()}else syncMap()});
try{loadPrefs(JSON.parse(localStorage.getItem('fitdar-prefs')))}catch{}
S.book.p=samplePartner();
if(WEB)S.waking=window.FITDAR_WEB.link?'link':'session'; /* until we know who is signed in */
fromHash();
native({type:'auth:ready'});
native({type:'wearables:refresh'});
}
