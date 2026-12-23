/* The badge drawings, in Fitdar's own colours. Each is a scene for a round medal; badgeArt() in app.js
 * adds the frame. bg: two background colours, rim: the frame, num: the number on the tag, tag: its colours. Canvas 120 × 132. */
window.FITDAR_BADGES={
first:{bg:['#4F7BFF','#1B3FD1'],rim:'#2B5CFF',art:`
 <path d="M60 60 20 0H44ZM60 60 76 0h24ZM60 60-6 40v26ZM60 60 126 40v26Z" fill="#fff" opacity=".13"/>
 <path d="M40 42H28c0 15 6 22 16 23M80 42h12c0 15-6 22-16 23" fill="none" stroke="#8DB81A" stroke-width="5.5" stroke-linecap="round"/>
 <path d="M37 33h46v21c0 16-10 25-23 25S37 70 37 54Z" fill="#C8F542"/><path d="M60 33h23v21c0 16-10 25-23 25Z" fill="#A5D321"/>
 <rect x="34" y="29" width="52" height="8" rx="4" fill="#E6FF9A"/>
 <path d="m60 43 3.7 7.6 8.3 1.2-6 5.8 1.4 8.3-7.4-3.9-7.4 3.9 1.4-8.3-6-5.8 8.3-1.2Z" fill="#fff"/>
 <path d="M55 78h10l2 11H53Z" fill="#8DB81A"/><rect x="43" y="88" width="34" height="8" rx="2.5" fill="#fff"/><rect x="38" y="95" width="44" height="10" rx="2.5" fill="#14161B"/>
 <path d="m27 24 1.6 4.4L33 30l-4.4 1.600L27 36l-1.6-4.400L21 30l4.4-1.600ZM95 70l1.3 3.7 3.7 1.3-3.7 1.300L95 80l-1.3-3.700L90 75l3.7-1.300Z" fill="#fff"/>`},
streak:{bg:['#343946','#14161B'],rim:'#14161B',num:'4',tag:['#2B5CFF','#fff'],art:`
 <path d="m60 22 38 22v44l-38 22-38-22V44Z" fill="#fff" opacity=".05"/><path d="m60 34 28 16v32L60 98 32 82V50Z" fill="#fff" opacity=".06"/>
 <path d="M66 17c4 17 26 27 26 52 0 20-14 33-32 33S28 89 28 71c0-13 7-20 11-29 5 3 8 8 8 14 10-9 18-22 19-39Z" fill="#C8F542"/>
 <path d="M66 17c4 17 26 27 26 52 0 20-14 33-32 33 12-6 19-16 17-31-2-16-14-26-11-54Z" fill="#9CCB1B"/>
 <path d="M61 57c2 10 14 15 14 28 0 10-7 17-16 17s-16-7-16-16c0-8 5-11 7-17 3 2 4 4 4 7 4-5 7-11 7-19Z" fill="#fff"/>
 <path d="M60 78c1 5 7 8 7 14 0 6-3 10-8 10s-8-4-8-9 4-7 5-10c1 1 2 2 2 4 1-3 2-5 2-9Z" fill="#2B5CFF"/>
 <path d="m86 26 7 3-3 7-7-3ZM98 44l4 2-2 4-4-2ZM32 28l5 2-2 5-5-2Z" fill="#C8F542"/>`},
places:{bg:['#DDFB7E','#B4E02B'],rim:'#8DB81A',num:'3',tag:['#14161B','#C8F542'],art:`
 <path d="M8 58 44 40l28 14 42-22v18L72 72 44 58 8 76Z" fill="#fff" opacity=".75"/><path d="M52 128 66 74 50 10h11l16 64-13 54Z" fill="#fff" opacity=".75"/>
 <path d="M82 84 112 72v28l-30 18Z" fill="#8DB81A" opacity=".55"/><path d="M14 30 40 18v14L14 46Z" fill="#8DB81A" opacity=".55"/>
 <ellipse cx="35" cy="78" rx="9" ry="3" opacity=".18"/><ellipse cx="86" cy="70" rx="9" ry="3" opacity=".18"/><ellipse cx="65" cy="100" rx="12" ry="4" opacity=".18"/>
 <path d="M35 78C27 67 22 61 22 54a13 13 0 0 1 26 0c0 7-5 13-13 24Z" fill="#14161B"/><circle cx="35" cy="54" r="5.5" fill="#C8F542"/>
 <path d="M86 70C78 59 73 53 73 46a13 13 0 0 1 26 0c0 7-5 13-13 24Z" fill="#fff"/><circle cx="86" cy="46" r="5.5" fill="#2B5CFF"/>
 <path d="M65 100C53 84 46 75 46 64a19 19 0 0 1 38 0c0 11-7 20-19 36Z" fill="#2B5CFF"/><path d="M65 45a19 19 0 0 1 19 19c0 11-7 20-19 36Z" fill="#1B3FD1"/><circle cx="65" cy="64" r="8" fill="#fff"/>`},
run:{bg:['#2B5CFF','#1230A8'],rim:'#2B5CFF',num:'50',tag:['#C8F542','#14161B'],art:`
 <path d="M0 104 120 34v22L0 126Z" fill="#fff" opacity=".1"/><path d="M0 80 120 10v10L0 90Z" fill="#fff" opacity=".08"/>
 <path d="M20 42h13M18 51h10M20 60h11" stroke="#C8F542" stroke-width="3.5" stroke-linecap="round"/>
 <g transform="translate(19 9) scale(.7) rotate(-14 62 68)">
 <path d="M31 40c7 8 17 7 24-1 8 9 16 18 26 22 9 3 20 4 21 15v6H29c-3-14-1-28 2-42Z" fill="#fff"/>
 <path d="M31 40c7 8 17 7 24-1l5 6c-9 9-20 11-31 5Z" fill="#D5DFFF"/>
 <path d="M81 61c9 3 20 4 21 15v6H82c-4-7-4-14-1-21Z" fill="#D5DFFF"/>
 <path d="m39 82 17-26 8 6-13 20ZM57 82l12-16 6 5-8 11Z" fill="#2B5CFF"/>
 <path d="m62 47-6 6M68 53l-6 6M74 58l-5 6" stroke="#14161B" stroke-width="3" stroke-linecap="round"/>
 <path d="M27 81h76c1 8-3 12-10 12H37c-7 0-10-5-10-12Z" fill="#C8F542"/><path d="M28 87h74c-1 4-4 6-9 6H37c-5 0-8-2-9-6Z" fill="#8DB81A"/></g>`},
dawn:{bg:['#2B5CFF','#BFD0FF'],rim:'#2B5CFF',art:`
 <path d="M60 80 22 14l14-6ZM60 80 53 4h14ZM60 80 84 8l14 6ZM60 80 4 40l6-13ZM60 80l50-53 6 13Z" fill="#fff" opacity=".28"/>
 <circle cx="60" cy="78" r="34" fill="#fff" opacity=".35"/><circle cx="60" cy="78" r="26" fill="#C8F542"/><path d="M60 52a26 26 0 0 1 0 52Z" fill="#A5D321"/>
 <path d="M0 84c16-14 30-15 46-4 12 8 26 8 40-3 12-9 22-9 34-1v60H0Z" fill="#1B3FD1"/>
 <path d="M0 100c20-13 38-11 54-2 20 11 40 9 66-8v46H0Z" fill="#14161B"/>
 <path d="M62 132c-2-12 12-14 8-21-3-5-12-5-8-11" fill="none" stroke="#C8F542" stroke-width="4" stroke-linecap="round"/>
 <path d="M24 46q5-6 9 0 4-6 9 0M80 38q4-5 7 0 3-5 7 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`},
night:{bg:['#14161B','#27429F'],rim:'#14161B',art:`
 <path d="M71 20a25 25 0 1 0 20 38 21 21 0 0 1-20-38Z" fill="#C8F542"/><path d="M71 20a25 25 0 0 0-7 47 27 27 0 0 1 7-47Z" fill="#E6FF9A"/>
 <path d="m30 32 1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.500ZM94 34l1.2 3.3 3.3 1.2-3.3 1.200L94 43l-1.2-3.3-3.3-1.2 3.3-1.200Z" fill="#fff"/><circle cx="24" cy="58" r="1.6" fill="#fff"/><circle cx="84" cy="24" r="1.6" fill="#fff"/><circle cx="101" cy="58" r="1.6" fill="#fff"/><circle cx="40" cy="20" r="1.4" fill="#fff"/>
 <path d="M8 84h14V74h13v14h9V66h16v18h8V72h17v14h9V78h18v54H8Z" fill="#2B5CFF"/><path d="M52 66h8v66h-8ZM77 72h8v60h-8Z" fill="#1B3FD1"/>
 <path d="M0 100h120v32H0Z" fill="#0B0D11"/><path d="M57 104h6v6h-6ZM55 114h10v9H55Z" fill="#C8F542"/>
 <path d="M26 80h4v4h-4ZM26 89h4v4h-4ZM47 73h4v4h-4ZM47 83h4v4h-4ZM71 78h4v4h-4ZM71 88h4v4h-4ZM98 84h4v4h-4ZM90 90h0" fill="#C8F542"/>`},
week:{bg:['#EEF2FF','#B9CBFF'],rim:'#2B5CFF',num:'5',tag:['#2B5CFF','#fff'],art:`
 <path d="M60 66 0 20V0h30ZM60 66l60-46v30ZM60 66l60 40v26H90Z" fill="#fff" opacity=".5"/>
 <g transform="rotate(5 60 64)"><rect x="30" y="35" width="62" height="62" rx="9" fill="#1B3FD1" opacity=".25"/><rect x="28" y="31" width="62" height="62" rx="9" fill="#fff"/><path d="M28 48v-8a9 9 0 0 1 9-9h44a9 9 0 0 1 9 9v8Z" fill="#14161B"/>
 <path d="M42 25v11M76 25v11" stroke="#C8F542" stroke-width="5" stroke-linecap="round"/>
 <g fill="#C8F542"><circle cx="41" cy="60" r="7"/><circle cx="59" cy="60" r="7"/><circle cx="77" cy="60" r="7"/><circle cx="59" cy="79" r="7"/><circle cx="77" cy="79" r="7"/></g>
 <path d="m37.5 60 2.5 2.7 4.5-5M55.5 60l2.5 2.7 4.5-5M73.5 60l2.5 2.7 4.5-5M55.5 79l2.5 2.7 4.5-5M73.5 79l2.5 2.7 4.5-5" fill="none" stroke="#14161B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`},
strength:{bg:['#2B303B','#14161B'],rim:'#C8F542',num:'10',tag:['#C8F542','#14161B'],art:`
 <path d="M0 96 120 20v36L0 132Z" fill="#2B5CFF"/><path d="M0 96 120 20v8L0 104Z" fill="#6E92FF"/>
 <g transform="rotate(32 60 62)"><rect x="26" y="57" width="68" height="10" rx="3" fill="#fff"/><rect x="26" y="62" width="68" height="5" fill="#B9BFCC"/>
 <rect x="12" y="54" width="8" height="16" rx="2" fill="#8DB81A"/><rect x="100" y="54" width="8" height="16" rx="2" fill="#8DB81A"/>
 <rect x="18" y="42" width="11" height="40" rx="3" fill="#A5D321"/><rect x="28" y="34" width="13" height="56" rx="3.5" fill="#C8F542"/><rect x="91" y="42" width="11" height="40" rx="3" fill="#A5D321"/><rect x="79" y="34" width="13" height="56" rx="3.5" fill="#C8F542"/>
 <path d="M31 38h3v48h-3ZM82 38h3v48h-3Z" fill="#fff" opacity=".6"/></g>
 <path d="m88 88 1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.800Z" fill="#fff"/>`},
swim:{bg:['#D5DFFF','#7D9EFF'],rim:'#1B3FD1',num:'5',tag:['#14161B','#C8F542'],art:`
 <circle cx="82" cy="28" r="7" fill="#fff" opacity=".8"/>
 <path d="M0 72q10-9 20 0t20 0 20 0 20 0 20 0 20 0v60H0Z" fill="#5C84FF"/>
 <circle cx="63" cy="66" r="15" fill="#fff"/><path d="M48 67a15 15 0 0 1 28-8.5L62 64l-2 14.5A15 15 0 0 1 48 67Z" fill="#C8F542"/><path d="M48 67a15 15 0 0 1 9-13.5c-4 7-4 15 0 23.5a15 15 0 0 1-9-10Z" fill="#A5D321"/>
 <path d="m58 65.5 12-3" stroke="#14161B" stroke-width="3"/><rect x="68" y="58.5" width="11" height="8" rx="4" transform="rotate(-12 73 62)" fill="#14161B"/>
 <path d="M32 78 45 41l42 6" fill="none" stroke="#14237A" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 78 45 41l42 6" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M0 84q10-9 20 0t20 0 20 0 20 0 20 0 20 0v50H0Z" fill="#2B5CFF"/><path d="M0 98q10-9 20 0t20 0 20 0 20 0 20 0 20 0v40H0Z" fill="#1B3FD1"/><path d="M0 112q10-9 20 0t20 0 20 0 20 0 20 0 20 0v30H0Z" fill="#14237A"/>
 <path d="M90 78q5-4 9 0M12 78q4-4 8 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`},
ride:{bg:['#C8F542','#EAFBB9'],rim:'#14161B',num:'100',tag:['#2B5CFF','#fff'],art:`
 <circle cx="88" cy="34" r="10" fill="#fff"/>
 <path d="M0 76 28 44l18 20 20-30 26 34 28-14v78H0Z" fill="#8DB81A" opacity=".55"/><path d="m66 34 9 12-6 3-5-3-4 2Z" fill="#fff"/>
 <path d="M0 98c34-10 74-10 120-2v36H0Z" fill="#14161B"/>
 <g fill="none" stroke="#14161B" stroke-width="4.5"><circle cx="37" cy="81" r="16.5" fill="#fff"/><circle cx="85" cy="81" r="16.5" fill="#fff"/></g>
 <path d="M37 66v30M22 81h30M27 71l20 20M47 71 27 91M85 66v30M70 81h30M75 71l20 20M95 71 75 91" stroke="#B9BFCC" stroke-width="1.3"/>
 <path d="M37 81 49 58h26L60 81ZM49 58l11 23M75 58l10 23" fill="none" stroke="#2B5CFF" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
 <path d="m49 58-3-7M75 58l-3-10h8" fill="none" stroke="#14161B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M39 50h14" stroke="#14161B" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="81" r="5" fill="#14161B"/>`},
calm:{bg:['#1B3FD1','#6E92FF'],rim:'#1B3FD1',num:'5',tag:['#C8F542','#14161B'],art:`
 <circle cx="60" cy="58" r="38" fill="#fff" opacity=".12"/><circle cx="60" cy="58" r="27" fill="#fff" opacity=".14"/>
 <path d="M60 88C36 90 20 78 17 60c18-1 34 8 43 28ZM60 88c24 2 40-10 43-28-18-1-34 8-43 28Z" fill="#8DB81A"/>
 <path d="M60 88C40 82 30 65 34 45c17 7 26 22 26 43ZM60 88c20-6 30-23 26-43-17 7-26 22-26 43Z" fill="#C8F542"/>
 <path d="M60 88C45 72 45 48 60 31c15 17 15 41 0 57Z" fill="#fff"/><path d="M60 31c15 17 15 41 0 57Z" fill="#D5DFFF"/>
 <path d="M0 90h120v42H0Z" fill="#14237A"/><path d="M34 97h52M44 105h44M58 113h20" stroke="#C8F542" stroke-width="3" stroke-linecap="round" opacity=".7"/>`},
mix:{bg:['#fff','#D5DFFF'],rim:'#14161B',num:'3',tag:['#14161B','#C8F542'],art:`
 <path d="M60 66 0 30V0h40ZM60 66 120 30v40ZM60 66l40 66H60Z" fill="#2B5CFF" opacity=".1"/>
 <circle cx="60" cy="42" r="21" fill="#C8F542"/><path d="M60 21a21 21 0 0 1 0 42 30 30 0 0 0 0-42Z" fill="#A5D321"/><path d="M43 30c9 5 11 17 5 28M77 30c-9 5-11 17-5 28" fill="none" stroke="#fff" stroke-width="3.5"/>
 <circle cx="39" cy="76" r="21" fill="#2B5CFF"/><path d="M39 55a21 21 0 0 1 0 42 30 30 0 0 0 0-42Z" fill="#1B3FD1"/><path d="M18 76h42M39 55v42M24 61c8 8 8 22 0 30M54 61c-8 8-8 22 0 30" fill="none" stroke="#14161B" stroke-width="2.6"/>
 <circle cx="81" cy="76" r="21" fill="#fff" stroke="#14161B" stroke-width="2.6"/><path d="m81 66 9.5 7-3.6 11H75.100l-3.6-11Z" fill="#14161B"/><path d="M81 66V56M90.5 73l9.5-3M86.9 84l6 8.500M75.1 84l-6 8.500M71.5 73 62 70" stroke="#14161B" stroke-width="2.6"/>`},
};
