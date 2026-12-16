import {UserRound} from 'lucide-react';
import type {Passenger} from '../passengers';

export function PassengerFace({person}:{person:Passenger}){
  if(!person.gender && !person.id.startsWith('demo-')) return <UserRound className="face" aria-label="Chưa rõ giới tính"/>;
  return <Face seed={person.seatNumber-1} gender={person.gender}/>;
}

export function Face({seed,gender}:{seed:number;gender?:Passenger['gender']}) {
  const hair=['#512f25','#282629','#663726','#38241e','#352124'][seed%5];
  const skin=['#ffce98','#ffc38c','#ffdbac','#ecac75'][seed%4];
  const shirt=['#ed7454','#3395ac','#f4a62e','#549e76','#a68bcf','#e46280'][seed%6];
  const long=gender?gender==='Nữ':[0,2,4,6,7,9,11,13,15,17,18,20,22,24,26,28,30,32,35,36,37,38,40].includes(seed%42);
  return <svg viewBox="0 0 60 60" aria-hidden={!gender} aria-label={gender} role="img" className="face">
    {long && <path fill={hair} d="M10 24Q10 3 30 3T50 24L55 48Q30 58 5 48Z"/>}
    {long && seed%3===0 && <circle fill={hair} cx="31" cy="9" r="9"/>}
    <path fill={shirt} stroke="#503127" strokeWidth="1.5" d="M10 58Q12 41 30 42T50 58Q30 62 10 58"/>
    <path fill="#fff6d9" d="M20 45Q30 37 40 45L34 53L30 49L26 53Z"/>
    <g fill={skin} stroke="#693b27" strokeWidth="1.4"><circle cx="11" cy="31" r="5"/><circle cx="49" cy="31" r="5"/><rect x="11" y="9" width="38" height="37" rx="17"/></g>
    <path fill={hair} d={['M10 30Q3 5 30 5Q55 5 50 30Q42 25 40 15Q29 24 19 22L22 17Q14 20 10 30','M11 31Q0 15 14 10L11 5L21 7Q38 -2 48 12Q56 15 49 31L44 19Q27 25 17 18Z','M11 31Q5 3 30 4T49 30L42 21H34L31 15L30 22H16Z','M11 30Q1 23 10 16Q7 9 19 9Q22 0 33 5Q47 0 48 12Q57 15 49 28L43 17Q36 23 27 18Q22 24 16 20Z'][seed%4]}/>
    {long && seed%2===0 && <path fill={shirt} d="M41 14L38 7Q44 4 46 11Q51 6 54 12L49 17Z"/>}
    {[22,38].map(place=><g key={place}><ellipse cx={place} cy="30" rx="2.1" ry="3" fill="#30201b"/><ellipse cx={place*1.45-13.5} cy="35" rx="3.7" ry="2.1" fill="#f58c78"/>{seed%5===1 && <circle cx={place} cy="30" r="6.8" fill="none" stroke="#382d27" strokeWidth="1.7"/>}</g>)}
    <path d="M26 36Q30 41 34 36" fill="none" stroke="#7a3025" strokeLinecap="round" strokeWidth="1.8"/>
  </svg>;
}

export function ThanhThat(){
  return <svg className="thanh-that" viewBox="0 0 188 108" role="img" aria-label="Thánh thất hai tháp và cờ Cao Đài">
    <defs>
      <g id="hall-roof" strokeLinejoin="round">
        <path d="M-24 0Q-10 1 0-9Q10 1 24 0L20 5H-20Z" fill="#993e31" stroke="#60362a" strokeWidth="1.5"/>
        <path d="M-24-2Q-22 5 0-9Q22 5 24-2M-20 4H20" fill="none" stroke="#ffc353" strokeWidth="2"/>
      </g>
      <g id="hall-tower" stroke="#946441" strokeWidth="1.2">
        <path d="M-18 96V47H-15V25H-13V10H13V25H15V47H18V96Z" fill="#fff9de"/>
        <path fill="#e4bc81" stroke="none" d="M10 12H13V26H15V48H18V96H11Z"/>
        <circle cy="19" r="5" fill="#487886" stroke="#c3934d"/>
        <path d="M-6 95V68A6 9 0 0 1 6 68V95ZM-6 45V34H6V45Z" fill="#46717a"/>
        <path d="M0 59V95M-6 71H6M-6 80H6M-6 88H6M0 34V45" stroke="#fff2c9"/>
        <path d="M0 2V10" strokeWidth="2"/>
        <use href="#hall-roof" transform="translate(0 10) scale(.78)"/>
        <use href="#hall-roof" transform="translate(0 27) scale(.9 .65)"/>
        <use href="#hall-roof" y="49"/>
      </g>
    </defs>
    <ellipse cx="90" cy="99" rx="89" ry="8" fill="#165b46" opacity=".38"/>
    <path d="M35 96V34H119V96Z" fill="#ffefc2" stroke="#96603b"/>
    <use href="#hall-roof" transform="translate(77 33) scale(1.94 1.2)"/>
    <path d="M58 42H96V51H58Z" fill="#36738d" stroke="#ce9d52"/>
    <use href="#hall-roof" transform="translate(77 56) scale(1.85 .85)"/>
    <path fill="#96382a" d="M62 64H92V68H62Z"/>
    <path fill="#264851" d="M56 74H98V96H56Z"/>
    <path stroke="#ffeabd" strokeWidth="4" d="M68 74V96M86 74V96"/>
    <use href="#hall-tower" x="30"/><use href="#hall-tower" x="124"/>
    <path d="M9 96H145L149 101H5Z" fill="#f9cd86" stroke="#855637"/>
    <path d="M151 97V14" stroke="#614535" strokeWidth="3"/>
    <circle cx="151" cy="13" r="3" fill="#ffbd34"/>
    <g className="sway">
      <path fill="#ffdb16" d="M152 17C163 11 174 23 186 16V24C174 31 163 19 152 25Z"/>
      <path fill="#105ac9" d="M152 24C163 18 174 30 186 23V31C174 38 163 26 152 32Z"/>
      <path fill="#ef3025" d="M152 31C163 25 174 37 186 30V38C174 45 163 33 152 39Z"/>
    </g>
  </svg>;
}

export function Landscape(){
  return <svg className="landscape" viewBox="0 0 1500 900" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#83d5f4"/><stop offset=".27" stopColor="#fffbcd"/><stop offset=".58" stopColor="#d6edbb"/></linearGradient>
      <linearGradient id="hill" x2="0" y2="1"><stop stopColor="#cfe477"/><stop offset="1" stopColor="#76bc59"/></linearGradient>
      <radialGradient id="shine"><stop stopColor="#fffaba"/><stop offset="1" stopColor="#fffbc5" stopOpacity="0"/></radialGradient>
      <g id="pine"><path fill="#745037" d="M-4 0L0 -110L5 0Z"/><g className="sway"><path fill="currentColor" d="M0 -140Q-8 -110 -20 -98L-12 -100L-30 -70L-18 -74Q-24 -59 -39 -45L-21 -50L-46 -15Q0 -27 45 -15L22 -49L38 -45L18 -74L29 -70L11 -100L20 -98Z"/><path fill="#d2ed75" opacity=".38" d="M0 -140L-20 -98L-9 -103L-30 -70L-14 -78L-39 -45L-14 -55L-46 -15L-4 -33L-9 -34L0 -60L-8 -59L1 -91L-4 -87Z"/></g></g>
      <g id="cloud"><path fill="#fffdf1" d="M0 0Q-8 -23 32 -24C33 -57 61 -58 76 -49C93 -105 168 -79 166 -33Q203 -46 212 -20Q247 -19 250 0Z"/><path fill="#fff" d="M-40 8H118Q121 14 0 14Z"/></g>
      <g id="bloom"><path fill="#278563" d="M0 0Q-43 14 -52 -29Q-18 -32 0 0Q6 -36 48 -39Q44 -4 0 0"/>{Array.from({length:19},(_,index)=><g key={index} transform={`translate(${Math.cos(index*2.4)*Math.sqrt(index)*6} ${Math.sin(index*2.4)*Math.sqrt(index)*5-35})`} fill={['#a297ed','#aabefa','#d7d7ff','#769fe6'][index%4]}><path d="M0 0C-18 -1 -8 -16 0 -5C9 -17 15 -1 5 0C11 11 -3 10 0 0"/><circle r="2" fill="#fff6ae"/></g>)}</g>
    </defs>
    <path fill="url(#sky)" d="M0 0H1500V900H0Z"/>
    <circle cx="1095" cy="125" r="181" fill="url(#shine)" className="sun"/><circle cx="1095" cy="125" r="58" fill="#ffdc71" stroke="#fff8bd" strokeWidth="6"/>
    <g className="clouds">{[[20,137,1.2],[330,85,.56],[830,125,.65],[1100,134,.8],[1320,89,1.3]].map(([left,top,size])=><use key={left} href="#cloud" transform={`translate(${left} ${top}) scale(${size})`}/>)}</g>
    <g stroke="#246175" strokeWidth="3.3" strokeLinecap="round" fill="none" className="birds"><path d="M350 57q10 -4 15 6q3 -13 15 -15M392 34q8 -2 12 5q4 -10 12 -10M400 79q6 -2 10 4q4 -8 10 -8"/></g>
    <path fill="#8cc9bd" d="M0 201L165 111Q181 102 208 119L330 181L480 115L766 221L970 147L1160 160L1350 81L1500 158V540H0Z"/>
    <path fill="#5da99c" d="M0 130Q190 222 275 151T545 192Q781 90 960 202Q1030 215 1170 138T1500 160V590H0Z"/>
    <path fill="#96ca68" d="M0 144Q310 202 599 191T1100 194Q1360 196 1500 110V670H0Z"/>
    {Array.from({length:55},(_,index)=><use key={index} href="#pine" color={index%2?'#388768':'#4e9c69'} transform={`translate(${index*28} ${220-60*Math.cos(index*.112)}) scale(${.2+(index*13%7)*.06})`}/>)}
    <path fill="url(#hill)" d="M0 477Q500 570 970 517T1500 470V900H0Z"/>
    <path fill="#e8c286" stroke="#f9e0a4" strokeWidth="8" d="M-5 541Q620 526 1505 549V620Q940 580 -5 634Z"/>
    <path fill="#a7d762" d="M0 596Q290 624 740 606T1500 622V900H0Z"/>
    <path fill="#d7e983" d="M0 705Q380 590 910 735T1500 657V900H0Z"/>
    <path fill="#78d7db" stroke="#f8f5bc" strokeWidth="8" d="M-40 810Q150 747 406 828T920 820T1580 795V930H-40Z"/>
    {Array.from({length:45},(_,index)=><path key={index} stroke="#fff" opacity=".63" strokeWidth="3" strokeLinecap="round" d={`M${index*137%1500} ${858+index*21%43}h${index%5*10}`}/>)}
    <path fill="#76bc53" d="M0 818Q125 782 311 910H0ZM1500 802Q1328 766 1090 910H1500Z"/>
    {[0,1500].map(edge=><g key={edge} transform={`translate(${edge} 0) scale(${edge?-1:1} 1)`}>{[[35,410,2.45],[110,300,1.38],[6,580,2.4],[17,837,1.75],[92,881,1.1],[194,902,.6]].map(([left,top,size],index)=><use key={top} href="#pine" color={index%2?'#237758':'#155d50'} transform={`translate(${left} ${top}) scale(${size})`}/>)}{[0,1,2,3,4,5].map(index=><use key={index} href="#bloom" transform={`translate(${index*38} ${884+index%3*17}) scale(${1.3-index*.08})`}/>)}<use href="#bloom" transform="translate(18 615) scale(1.15)"/></g>)}
    {Array.from({length:100},(_,index)=><path key={index} stroke={index%4?'#72b451':'#fffcc1'} strokeWidth="3" fill="none" d={`M${index*113%1500} ${620+index*31%155}l4 6l3 -9`}/>)}
  </svg>;
}