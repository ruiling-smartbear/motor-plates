const series=[
['勒芒','lm','787B','24H LE MANS','勒芒 24 小时赛','#083e35','#ffb547','#f4f2df','四转子的声音，为什么只在最高领奖台上响过一次？','lm19.jpg'],
['DTM','dtm','155','DEUTSCHE TOURENWAGEN','德国房车赛','#500b1d','#ffb9a6','#f9eae4','四驱、短悬和高转速，阿尔法怎样闯进德国厂商的主场？','tc53.jpg'],
['BTCC','bt','850','BRITISH TOURING CARS','英国房车锦标赛','#092f70','#ffe151','#e7eff9','把旅行车开上发车格，沃尔沃的长车顶藏着什么优势？','tc293.jpg'],
['F1 实验室','six','P34','FORMULA ONE • DESIGN','历史 F1 · 六轮与革新','#09205a','#ffce00','#f5f1dd','前轮缩小之后，为什么还要再加一对？','P34'],
['F1 2026','gp','2026','FORMULA ONE • GRID','一级方程式赛车','#27203d','#b7f68b','#eeedf5','新一代动力单元与主动空气动力学，改变了赛车在直道和弯道之间的取舍。','']
].filter(s=>halls.includes(s[0]))
const stories={
'lm19.jpg':[1991,'55 号车怎样跑完最后一棒','马自达把四个转子沿偏心轴排开，省下了活塞往复运动所需的空间。R26B 的进气管能随转速改变有效长度，出弯需要扭矩，高速路段需要功率，车手可以在更宽的转速范围里使用这台发动机。','1991 年的比赛里，车组一直盯着油耗。索伯的 1 号 C11 遇上冷却系统故障时，马自达已经跑到了能接手领先的位置。55 号最终完成 362 圈。次年最高组别转向 3.5 升自然吸气活塞发动机，转子车的机会随规则更替而结束。'],
'lm8.jpg':[1966,'并排冲线，距离却不同','福特把 7 升 V8 放进 Mk II，直道上有了足够的速度，减速时刹车就要消耗更多能量。车队把更换制动盘也纳入进站操作，耐力赛的竞争延伸到了维修区。','最后时刻福特安排几台车一起冲线。迈凯伦和阿蒙的 2 号车从更靠后的位置发车，在相同的比赛时间里走得更远，最终拿到福特的第一场勒芒全场胜利。'],
'lm10.jpg':[1970,'把车尾截短','早期 917 在高速下难以控制。工程师调整后部气流，短尾版把车尾上缘抬高，让空气更稳定地作用在尾部。长尾版追求低阻力，短尾版给车手更多稳定感。','1970 年雨水打乱比赛，赫尔曼与阿特伍德驾驶红白 23 号短尾车夺冠。保时捷此前多次赢下组别，这一次终于站上全场第一。'],
'lm13.jpg':[1982,'底板也会产生下压力','C 组把燃油用量变成比赛约束。956 采用铝制单体壳，车底两条通道让气流加速再扩散，利用车底压差产生抓地力。工程师因此可以少依赖大角度尾翼。','首次参加勒芒，三台厂车按 1、2、3 号的顺序包揽前三。随后客户车队也拿到了这副底盘，厂队与私人车队开始用相近的机器较量。'],
'lm31.jpg':[2011,'只剩一台奥迪','奥迪在 R18 上改用封闭驾驶舱，车手透过狭窄风挡辨认慢车，夜里还要处理灯光和雨水。','两台队友的赛车先后因撞车退出。2 号车独自面对标致，跑完 355 圈后，双方的差距只有 13.854 秒。'],
'lm32.jpg':[2016,'最后几分钟的易位','919 把前轴制动回收和排气能量回收送进同一套电池，前轴电机在加速时再释放能量。','比赛临近结束，领先的丰田 5 号车突然失去动力。保时捷 2 号车在终点直道附近赶过它，拿下了一度几乎不可能到手的胜利。'],
'lm35.jpg':[2023,'五十年后，重返最高组别','499P 将双涡轮 V6 连接后轮，前轴另有电机。前轴动力必须等到规则允许的速度才能介入，四驱什么时候有效，取决于车速。','百年纪念赛的最后一次进站，51 号车在维修区短暂停住，重新启动后才离开。皮耶尔·圭迪、乔维纳齐和卡拉多最终击败丰田，为法拉利带回自 1965 年以来首座勒芒全场冠军奖杯。']
}
function essay(c){
 if(c.image==='f1-240.jpg')return `<section class="essay"><small>ANDERSTORP　/　1976</small><h3>从侧面数，只有三只轮子？</h3><p>照片里靠近车鼻的两只小轮，分别装在两根前轴上。另一侧也有两只，方向盘通过连杆带动四轮转向。座舱后方那对宽大的后轮负责驱动。</p><p>车手坐在两根前轴后面，车身又挡住小轮胎。设计师在座舱两侧开了透明小窗，让车手能看见前轮，判断刹车时有没有锁死。</p><p>1976 年 6 月 13 日，谢克特从杆位起跑，在安德斯托普拿到这台六轮车唯一的大奖赛胜利。照片拍于 2008 年的银石经典赛。</p><a target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/1976_Swedish_Grand_Prix">瑞典大奖赛赛果</a></section>`
 const x=stories[c.image]
 if(!x)return ''
 const r=results.find(r=>r.year==x[0])
 return `<section class="essay"><small>LE MANS　/　${r.year}</small><h3>${x[1]}</h3><p>${x[2]}</p><p>${x[3]}</p><b>${esc(r.car)}</b><p>${esc(r.drivers)}</p><a href="${r.source}" target="_blank" rel="noopener">查看当届比赛记录</a></section>`
}
function archive(){
 openBox('勒芒 24 小时赛　/　全场总冠军',`<article><h2>1923 – 2026</h2><p>共 94 届。1936 年因罢工停办，1940 至 1948 年因战争和赛道重建停办。每个车型链接通往当届比赛记录。</p><aside><a href="https://www.24h-lemans.com/en/track-record" target="_blank">赛事官网</a>　<a href="https://en.wikipedia.org/wiki/List_of_24_Hours_of_Le_Mans_winners" target="_blank">冠军总表</a>　<a href="winners.csv" download>下载年表</a></aside><input class="yearpick" type="search" aria-label="检索冠军" placeholder="年份、车型、车队或车手" oninput="yearList(this.value)"><div id="years"></div></article>`)
 yearList('')
}
function yearList(q){$('#years').innerHTML=results.slice().reverse().filter(x=>[x.year,x.car,x.drivers,x.team].join(' ').toLowerCase().includes(q.trim().toLowerCase())).map(x=>`<div class="champ"><b>${x.year}</b><div><a target="_blank" rel="noopener" href="${x.source}">${esc(x.car)}</a><br>${esc(x.drivers)}<br><small>${esc(x.team)}</small></div></div>`).join('')||'未找到对应的冠军记录。'}
function racing(i=0){
 if(!series[i])return
 const [title,style,mark,en,cn,ink,accent,paper,line,lead]=series[i]
 if(location.hash!=='#'+style)history.replaceState(null,'','#'+style)
 hall=title;term='';const pool=cars.filter(c=>c.hall===title)
 const c=pool.find(c=>c.image===lead||lead==='P34'&&c.name.includes(lead))||pool[0]
 document.body.classList.add('race')
 for(const [k,v] of Object.entries({ink,accent,paper}))document.body.style.setProperty('--'+k,v)
 main.innerHTML=`<nav class="races">${series.map((s,j)=>`<button class="${j===i?'selected':''}" onclick="racing(${j})">${s[0]}</button>`).join('')}<button onclick="archive()">历届冠军</button></nav>
 <section class="spread ${style}"><article><small>${en}　/　${pool.length} 台</small><div class="mark ${style}"><i></i>${mark}</div><h1>${esc(c.brand)}　${esc(c.name)}</h1><p>${esc(c.body)}</p></article><figure>${img(c)}<button onclick="view(${c.id})">阅读车型故事</button></figure></section>
 <div class="strip"><span>${line}</span>${i===0?'<button onclick="archive()">94 届冠军年表</button>':'<button onclick="document.querySelector(\'.catalog\').scrollIntoView()">浏览本馆</button>'}</div>
 <section class="catalog"><div class="row"><h2>${cn}　<small id="total"></small></h2><input type="search" placeholder="在本馆检索" aria-label="在本馆检索" oninput="term=this.value;filter()"></div><div class="grid"></div></section>`
 filter();save();window.scrollTo(0,0)
}
// launch
function switchHall(i){let j=series.findIndex(s=>s[0]===halls[i]);if(j>=0)return racing(j);hall=halls[i];term='';render();scrollTo(0,0)}
const initialHall=Number(location.hash.split('#hall-')[1])
if(halls[initialHall])switchHall(initialHall)
else if(location.hash==='#tuning'){hall='日本改装';render()}else if(location.hash==='#all'){library()}else{let i=series.findIndex(s=>s[1]===location.hash.slice(1));racing(Math.max(i,0))}
