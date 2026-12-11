'use strict';
const questions=[
{place:'01 / ПЕРВЫЙ ВЫЕЗД',title:'Ну что, куда поедем?',desc:'Представь: ты с инструктором планируешь первые занятия. С чего тебе хотелось бы начать?',bubble:'Навигатор готов.<br>Самооценка загружается…',answers:[['По знакомым улицам. Мозгу и так есть чем заняться.',0,'Знакомые улицы — хороший способ освободить внимание для новых навыков.'],['Туда, где ещё не был. Хочу открыть свою карту города.',1,'Любопытство в комплекте. Осталось добавить навыки и внимательность.'],['Где можно больше попрактиковаться. Я уже мысленно пристегнулся.',2,'Энергия есть! Инструктор поможет подобрать посильные задачи.'],['Сначала освоюсь на площадке. Город подождёт пять минут.',3,'Спокойный старт — тоже старт. У каждого свой темп.']]},
{place:'02 / ТЕБЕ СИГНАЛЯТ',title:'Сзади кто-то очень спешит',desc:'Ты остановился перед нерегулируемой зеброй. Пешеход уже на проезжей части, а водитель сзади сигналит. О чём ты подумаешь?',bubble:'Бип-бип — это звук.<br>Не команда к панике.',answers:[['Подожду, пока пешеход перейдёт.',0,'Чужое нетерпение не должно управлять твоими действиями.'],['Наверное, у него суп выкипает. А у меня свой маршрут.',1,'Юмор помогает выдохнуть. Внимание при этом оставляем на дороге.'],['Хочется быстрее тронуться, но я подожду.',2,'Заметить импульс — уже полезно. Спешка не заменяет контроль.'],['Буду нервничать, но останусь на месте.',3,'Знакомое чувство. Можно волноваться и всё равно спокойно дождаться, пока пешеход перейдёт.']]},
{place:'03 / ПАРКОВОЧНЫЙ КВЕСТ',title:'Место есть. Вопросы тоже.',desc:'На парковке магазина есть свободное место между машинами, а чуть дальше — несколько свободных мест подряд. Что тебе ближе?',bubble:'Машина помещается.<br>Уверенность — пока не вся.',answers:[['Сначала оценю расстояния. Глазомер тоже стажёр.',0,'Хорошая привычка — оценивать пространство до манёвра.'],['Встану подальше и прогуляюсь. Заодно найду новую кофейню.',1,'Можно выбирать удобное место. Парковка не обязана быть соревнованием.'],['Хочу научиться вставать между машинами с инструктором.',2,'Отличная задача для практики: постепенно и с понятными ориентирами.'],['Просторная парковка. Сегодня без геометрии повышенной сложности.',3,'Начинать с простого нормально. С практикой выбор удобных мест станет шире.']]},
{place:'04 / НЕ ТОТ ПОВОРОТ',title:'Ой. Нам было туда.',desc:'Нужный поворот остался позади. Навигатор молчит так, будто разочарован. Как реагируешь?',bubble:'Маршрут перестроен.<br>Самоуважение сохранено.',answers:[['Спокойно продолжу и найду подходящий путь.',0,'Пропущенный поворот — небольшая задержка, а не повод для резкого манёвра.'],['Поздравляю всех: у нас незапланированная экскурсия.',1,'Новый маршрут — тоже маршрут. Главное, продолжать следить за дорогой.'],['Обидно! Но наверстаю маршрутом, а не скоростью.',2,'Эмоция пройдёт. Возможность принять спокойное решение останется.'],['Буду переживать, но попрошу инструктора подсказать.',3,'Просить помощи во время обучения совершенно нормально. Для этого инструктор рядом.']]},
{place:'05 / ТВОЯ СВОБОДА',title:'Права получены. Что дальше?',desc:'Представь, что обучение и экзамены позади. Какая мысль радует тебя больше всего?',bubble:'Финальная остановка:<br>«Я теперь сам за рулём».',answers:[['Могу сам планировать дела и не зависеть от расписания.',0,'Самостоятельность начинается с навыков, которые можно применять каждый день.'],['Выходные, новый город и плейлист. Поехали!',1,'У свободы передвижения много приятных маршрутов.'],['Наконец освоил то, что давно хотел. Следующая цель?',2,'Любовь к новым навыкам — полезный двигатель обучения.'],['Я смог. Теперь буду постепенно набираться опыта.',3,'Уверенность растёт с опытом. Не обязательно чувствовать её всю в первый день.']]}
];
const rules = [
 {points:'пп. 21.1–21.2', section:'d2a59b4261d79be841e0f1ce86cb9e7bf4ee4c1a', text:'Первые упражнения выполняют на закрытой площадке или автодроме. На дорогах учебная езда допускается только с обучающим вождению.'},
 {points:'п. 14.1', section:'7c45508e360f5b7b8ae1443d73feb01f52a6199d', text:'Уступи пешеходу, который уже переходит дорогу или вступил на проезжую часть на нерегулируемом переходе. В этой ситуации дождись, пока он освободит дорогу.'},
 {points:'пп. 8.1–8.2, 8.12', section:'2fdfa8559de67744dab415a31c1f987bc016016b', text:'Перед манёвром подай сигнал поворота и убедись, что никому не создашь помех. Если паркуешься задним ходом, проверь, что путь свободен. При необходимости попроси другого человека помочь.'},
 {points:'пп. 8.11–8.12', section:'2fdfa8559de67744dab415a31c1f987bc016016b', text:'На перекрёстке задний ход запрещён. После пропущенного поворота продолжай движение и перестрой маршрут с учётом знаков и разметки.'},
 {points:'п. 10.1', section:'803907f6876a655f77995888208488d4bfccf247', text:'Выбирай скорость в пределах ограничения с учётом видимости, состояния дороги и погоды. Скорость должна позволять контролировать движение, а при обнаружении опасности нужно снижать её вплоть до остановки.'}
];
const pddUrl = 'https://www.consultant.ru/document/cons_doc_LAW_2709/';
const results = [
  {
    style: 'planner', scene: 0, name: 'Водитель с планом',
    line: 'Сначала оцениваешь обстановку, потом действуешь.',
    text: 'Тебе спокойнее за рулём, когда понятен маршрут. Ты предпочитаешь заранее подумать, где повернуть или припарковаться, чтобы не решать всё в последний момент.',
    tip: 'Что попробовать на занятиях',
    learn: 'Вместе с инструктором проехать знакомый маршрут и заранее разобрать места, где нужно перестроиться.',
    animation: 'Знакомый маршрут', steps: ['Проверяем обстановку', 'Начинаем поездку', 'Держим свою полосу'],
    alt: 'Учебная машина ждёт, затем плавно едет по своей полосе. На карточке маршрута последовательно отмечаются три этапа.'
  },
  {
    style: 'explorer', scene: 4, name: 'Любитель новых маршрутов',
    line: 'Даже знакомый город хочется увидеть с новой стороны.',
    text: 'Тебя радует возможность поехать туда, где ты ещё не был. Если нужный поворот остался позади, тебе проще спокойно перестроить маршрут и ехать дальше.',
    tip: 'Что попробовать на занятиях',
    learn: 'Проехать с инструктором по незнакомым улицам и заранее замечать знаки, полосы и нужные повороты.',
    animation: 'За городом', steps: ['Выезжаем за город', 'Продолжаем по своей полосе', 'Впереди новый маршрут'],
    alt: 'Машина едет по своей полосе по загородной дороге. На карточке плавно поворачивается стрелка компаса.'
  },
  {
    style: 'practice', scene: 2, name: 'Водитель-практик',
    line: 'Лучше всего запоминаешь то, что сделал сам.',
    text: 'Тебе нравится разбирать манёвры на практике. Когда парковка кажется сложной, тебе хочется выполнить её вместе с инструктором и понять, что делать на каждом этапе.',
    tip: 'Что попробовать на занятиях',
    learn: 'Повторить парковку с разными ориентирами и обсудить с инструктором, что получилось и что стоит поправить.',
    animation: 'Парковка', steps: ['Подъезжаем к месту', 'Плавно поворачиваем', 'Занимаем место'],
    alt: 'Машина поворачивает в свободное место между припаркованными автомобилями. На карточке повторяется контур парковочного манёвра.'
  },
  {
    style: 'steady', scene: 1, name: 'Водитель в своём темпе',
    line: 'Сохраняешь спокойствие, даже когда тебя торопят.',
    text: 'Тебе важно освоиться и увидеть, что вокруг безопасно. Если ситуация непривычная, ты готов взять паузу или попросить инструктора подсказать.',
    tip: 'Что попробовать на занятиях',
    learn: 'Начать со знакомых упражнений и добавлять более сложные дорожные ситуации, когда базовые действия станут привычнее.',
    animation: 'Пешеходный переход', steps: ['Останавливаемся перед зеброй', 'Ждём, пока пешеход перейдёт', 'Возобновляем движение'],
    alt: 'Машина останавливается перед зеброй, пропускает пешехода и продолжает движение. На карточке схематично показана зебра.'
  }
];
const panel=document.getElementById('panel'),scene=document.getElementById('scene'),bubble=document.getElementById('bubble');
const resultCard = document.getElementById('resultMotion');
const resultMotionLabel = document.getElementById('resultMotionLabel');
const resultMotionArt = document.getElementById('resultMotionArt');
const resultArt = {
  planner: '<i></i><i></i><i></i>',
  explorer: '<i></i>',
  practice: '<i></i><i></i><i></i>',
  steady: '<i></i><i></i><i></i><i></i><b></b>'
};
let resultScene = null;
function showResultScene(result) {
  resultScene = result;
  resultCard.dataset.style = result.style;
  resultMotionLabel.textContent = result.animation;
  resultMotionArt.innerHTML = resultArt[result.style];
  resultCard.hidden = false;
  setScene('ТВОЙ ВОДИТЕЛЬСКИЙ ХАРАКТЕР',5,result.line,result.scene);
}
function clearResultScene() {
  resultScene = null;
  resultCard.hidden = true;
}
function drawResultCard(t) {
  if (!resultScene) return;
  resultCard.style.setProperty('--progress', t);
  resultCard.dataset.stage = t < .26 ? '0' : t < (resultScene.style === 'steady' ? .72 : .65) ? '1' : '2';
}
let step=0,choices=[],selected=null,resultIndex=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
function updateMotion(){document.body.classList.toggle('paused',paused);const b=document.getElementById('motion');b.textContent=paused?'Включить анимацию':'Пауза анимации';b.setAttribute('aria-pressed',String(paused));}
document.getElementById('motion').onclick=()=>{paused=!paused;updateMotion();};
function seasonForDate(date) {
  const month = Number(new Intl.DateTimeFormat('en-US', {
    month: 'numeric',
    timeZone: 'Europe/Moscow'
  }).format(date));
  if (month === 12 || month <= 2) return 'winter';
  if (month <= 5) return 'spring';
  if (month <= 8) return 'summer';
  return 'autumn';
}
const season = seasonForDate(new Date());
function landscape(name) {
  return `landscapes/${season}/${name}.webp`;
}
const scenes = [
 {src:landscape('scene-1'),alt:'Учебная машина плавно выезжает по улице рядом с парком',duration:9000,route:[[0,52.3,88,0],[.15,52.3,88,0],[.8,52.3,20,0],[1,52.3,20,0]],captions:['Проверяем обстановку','Набираем скорость плавно','Едем по своей полосе']},
 {src:landscape('crossing'),alt:'Учебная машина стоит перед переходом, машина позади сигналит; затем обе продолжают движение',duration:16000,route:[[0,53.5,74,0],[.22,53.5,40,0],[.72,53.5,40,0],[1,53.5,12,0]],captions:['Останавливаемся перед переходом','Пропускаем пешехода. Сигнал сзади не торопит','Пешеход закончил переход — едем']},
 {src:landscape('scene-3'),alt:'Машина подъезжает по парковочному проезду, поворачивает налево и занимает свободное место',duration:11000,route:[[0,68,89,0],[.38,68,63,0],[.52,67,55,-45],[.67,63,50,-90],[.85,58,50,-90],[1,58,50,-90]],captions:['Подъезжаем к свободному месту','Плавно поворачиваем','Паркуемся. Можно выдохнуть']},
 {src:landscape('scene-4'),alt:'Машина проезжает правый поворот и спокойно продолжает движение прямо',duration:10000,route:[[0,52.3,36,0],[.2,52.3,36,0],[1,52.3,14,0]],captions:['Поворот уже остался позади','Продолжаем движение по своей полосе','Продолжаем прямо. Ищем новый маршрут']},
 {src:landscape('scene-5'),alt:'Машина едет по загородной дороге между деревьями',duration:10000,route:[[0,51.2,91,0],[.5,51.2,55,0],[1,51.2,15,0]],captions:['Город остаётся позади','Впереди новые маршруты','Твоя самостоятельная поездка']}
];
let sceneIndex=0,elapsed=0,lastFrame=null,frameId=null,loadToken=0,sceneReady=false;
const introScene={src:landscape('road'),alt:'Пять машин едут по своим полосам: сначала по основной улице, затем по боковой. После остановки транспорта пешеходы переходят по зебрам. На жёлтой машине знак У.',duration:22000,route:[[0,0,0,0],[1,0,0,0]],captions:[]};
// Coordinates on the 1536 × 1024 artwork. Separate right-hand lanes.
// Lane centre-lines follow the perspective and bends of the painted road.
const northeastLane=[[725,865],[785,805],[1015,565],[1190,405],[1335,245],[1410,145]];
const cityTraffic=[
 {id:'player',start:0,drive:6,arrival:14,approach:[[540,1020],[605,985],[725,865]],route:northeastLane,mirror:1,bearing:-30},
 {id:'introRed',start:.7,drive:6.9,arrival:15,approach:[[540,1020],[605,985]],route:[[605,985],...northeastLane],mirror:1,bearing:-30},
 {id:'introBlue',start:0,drive:6,approach:[[1340,110],[1240,200],[1070,320]],route:[[1070,320],[1000,375],[885,455],[735,580],[575,715],[250,995]],mirror:1,bearing:145},
 {id:'introSide',start:7,drive:6,approach:[[1490,735],[1410,707],[1320,675]],route:[[1320,675],[1080,605],[850,530],[600,450],[380,370],[180,310],[100,285]],mirror:-1,bearing:-150},
 {id:'introWhite',start:7,drive:6,approach:[[100,340],[190,380],[300,430]],route:[[300,430],[520,520],[790,625],[1100,755],[1300,820],[1420,860]],mirror:-1,bearing:35}
];
// Round small lane bends without overshooting the painted lane centre-line.
function roundedLane(points){const out=[points[0]];for(let i=1;i<points.length-1;i++){const a=points[i-1],b=points[i],c=points[i+1],r=Math.min(35,Math.hypot(b[0]-a[0],b[1]-a[1])*.2,Math.hypot(c[0]-b[0],c[1]-b[1])*.2);const n=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.hypot(c[0]-b[0],c[1]-b[1]);const entry=[b[0]+(a[0]-b[0])*r/n,b[1]+(a[1]-b[1])*r/n],exit=[b[0]+(c[0]-b[0])*r/m,b[1]+(c[1]-b[1])*r/m];out.push(entry);for(let j=1;j<=12;j++){const t=j/12;out.push([0,1].map(k=>(1-t)*(1-t)*entry[k]+2*(1-t)*t*b[k]+t*t*exit[k]));}}out.push(points[points.length-1]);return out;}
cityTraffic.forEach(car=>{car.route=roundedLane(car.route);car.approach=roundedLane(car.approach);});
const smooth01=t=>{const u=Math.max(0,Math.min(1,t));return u*u*(3-2*u);};
function trafficPose(car,sec){
 let path,u,state,opacity=1;const arrival=car.arrival??14;
 if(sec<car.start){path=car.route;u=0;state='waiting';}
 else if(sec<car.start+car.drive){path=car.route;const progress=(sec-car.start)/car.drive;u=progress*progress*(2-progress);state='driving';opacity=1-smooth01((u-.80)/.20);}
 else if(sec<arrival)return null;
 else if(sec<17){path=car.approach;const progress=(sec-arrival)/(17-arrival);u=1-(1-progress)*(1-progress);state='approaching';opacity=smooth01(progress/.25);}
 else{path=car.approach;u=1;state='waiting';}
 const point=pathPoint(path,u),before=pathPoint(path,Math.max(0,u-.015)),after=pathPoint(path,Math.min(1,u+.015));
 return {point,state,opacity,angle:Math.atan2(after[1]-before[1],after[0]-before[0])*180/Math.PI-car.bearing};
}
const cityWalks=[
 [[650,377],[610,400],[587,435],[377,532],[337,565],[340,610]],
 [[1270,552],[1225,563],[1048,724],[1007,765],[1100,810]],
 [[424,339],[489,360],[552,383]],
 [[1060,193],[980,238],[900,283],[836,318]]
];
function pathPoint(points,t){const lengths=points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1]));let d=Math.max(0,Math.min(t,1))*lengths.reduce((a,b)=>a+b,0);for(let i=0;i<lengths.length;i++){if(d<=lengths[i]||i===lengths.length-1){const f=d/lengths[i];return [points[i][0]+f*(points[i+1][0]-points[i][0]),points[i][1]+f*(points[i+1][1]-points[i][1])];}d-=lengths[i];}return points[0];}
function introTraffic(t){
 const sec=t*22,cycle=Math.floor(elapsed/22000),learner=document.getElementById('learnerSign');
 cityTraffic.forEach(car=>{const el=document.getElementById(car.id),position=trafficPose(car,sec);
 el.hidden=!position;if(!position){if(car.id==='player')learner.hidden=true;return;}
 const {point,angle,state,opacity}=position;el.dataset.trafficState=state;el.style.opacity=String(opacity);
 el.style.left=point[0]/15.36+'%';el.style.top=point[1]/10.24+'%';const width=(2.2+6.8*Math.max(0,point[1])/1024)*(car.bearing===145||car.bearing===35?.88:1);el.style.width=width+'%';el.style.transform='translate(-50%,-50%) rotate('+angle+'deg) scaleX('+car.mirror+')';
 if(car.id==='player'){learner.hidden=false;learner.style.opacity=String(opacity);learner.style.width=width*.24+'%';learner.style.left=point[0]/15.36+'%';learner.style.top=(point[1]/10.24-1.3)+'%';}
 });
 cityWalks.forEach((path,i)=>{let u,walking;if(i<2){u=Math.max(0,Math.min((sec-17)/3,1));walking=sec>17&&sec<20;if(cycle%2)u=1-u;}else{const v=elapsed/6000;u=Math.floor(v)%2?1-v%1:v%1;walking=true;}
 const el=document.getElementById('introPerson'+i),point=pathPoint(path,u);el.hidden=false;el.style.left=point[0]/15.36+'%';el.style.top=point[1]/10.24+'%';el.style.width=(2+point[1]/1024)+'%';el.style.transform='translate(-50%,-94%) scaleX('+((i<2?cycle%2:Math.floor(elapsed/6000)%2)?1:-1)+')';el.style.marginTop=walking?Math.sin(elapsed/95)*.6+'px':'0';});
 const main=sec<5?'green':sec<6?'yellow':sec>=21?'ready':'red';const side=sec>=7&&sec<12?'green':sec>=12&&sec<13?'yellow':sec>=6&&sec<7?'ready':'red';
 ['signalMainA','signalMainB','signalSide'].forEach((id,i)=>{const el=document.getElementById(id);el.hidden=false;el.dataset.light=i===2?side:main;});
 document.getElementById('actionText').textContent=sec<6?'Основная улица едет — боковая ждёт':sec<7?'Перекрёсток освобождается':sec<13?'Теперь едет боковая улица':sec<14?'Машины завершают проезд':sec<17?'Машины останавливаются перед переходами':sec<20?'Пешеходы идут — машины ждут перед переходами':'Готовимся к следующему проезду';
 document.getElementById('pedestrianSignal').hidden=false;document.getElementById('pedestrianSignal').textContent=sec>=17&&sec<20?'Пешеходам: зелёный':'Пешеходам: красный';document.getElementById('pedestrianSignal').dataset.go=String(sec>=17&&sec<20);
}
function currentScene() {
  if (sceneIndex === -1) return introScene;
  return scenes[sceneIndex];
}
const player=document.getElementById('player'),follower=document.getElementById('follower');
function pose(route,t){let b=route.findIndex(p=>p[0]>=t);if(b<=0)return route[0].slice(1);const a=route[b-1],z=route[b],f=(t-a[0])/(z[0]-a[0]);const eased=f*f*(3-2*f);return [1,2,3].map(i=>a[i]+(z[i]-a[i])*eased);}
function placeCar(el,p){el.style.left=p[0]+'%';el.style.top=p[1]+'%';el.style.transform='translate(-50%,-50%) rotate('+p[2]+'deg)';}
function drawScene(t){const cfg=currentScene();document.getElementById('introBlue').hidden=sceneIndex!==-1;document.getElementById('introRed').hidden=sceneIndex!==-1;for(let i=0;i<4;i++)document.getElementById('introPerson'+i).hidden=sceneIndex!==-1;const p=pose(cfg.route,t);placeCar(player,p);player.style.width=sceneIndex===-1?(7+5*p[1]/100)+'%':'';follower.hidden=sceneIndex!==1||Boolean(resultScene);document.getElementById('horn').hidden=sceneIndex!==1||Boolean(resultScene)||t<.4||t>.55;placeCar(follower,[p[0],p[1]+15,p[2]]);
 const pedestrian=document.getElementById('pedestrian');pedestrian.hidden=sceneIndex!==1;const walk=Math.max(0,Math.min((t-.26)/.4,1));placeCar(pedestrian,[40+walk*20,28,0]);
 const indicator=document.getElementById('indicator');indicator.hidden=!(sceneIndex===2&&t>.22&&t<.67)||Math.floor(t*cfg.duration/450)%2===1;placeCar(indicator,[p[0]-3,p[1],p[2]]);
 if(sceneIndex===-1)introTraffic(t);else{['introSide','introWhite','learnerSign','signalMainA','signalMainB','signalSide','pedestrianSignal'].forEach(id=>document.getElementById(id).hidden=true);player.hidden=false;player.style.opacity='1';document.getElementById('actionText').textContent=(resultScene?.steps ?? cfg.captions)[t<.26?0:t<(sceneIndex===1?.72:.65)?1:2];drawResultCard(t);}}
function tick(now){if(lastFrame!==null&&!paused&&sceneReady)elapsed+=Math.min(now-lastFrame,100);lastFrame=now;if(sceneReady)drawScene(sceneIndex===-1?(elapsed%22000)/22000:Math.min(elapsed/currentScene().duration,1));frameId=requestAnimationFrame(tick);}
function activateScene(index){sceneReady=false;sceneIndex=index;elapsed=0;lastFrame=null;scene.dataset.motionScene=String(index);const cfg=currentScene();const road=document.getElementById('road');const token=++loadToken;const world=document.getElementById('world');const loading=document.getElementById('sceneLoading');world.classList.add('loading');world.setAttribute('aria-busy','true');loading.hidden=false;loading.textContent='Загружаем дорожную сцену…';world.setAttribute('aria-label',resultScene?.alt ?? cfg.alt);document.getElementById('routeMarker').hidden=index!==3;player.src=index===-1?'city-car.png':'car.png';
 // Bind the new source immediately: never animate the new route on the previous map.
 road.onload=()=>{if(token!==loadToken)return;elapsed=0;lastFrame=null;sceneReady=true;drawScene(0);world.classList.remove('loading');world.setAttribute('aria-busy','false');loading.hidden=true;};
 road.onerror=()=>{if(token!==loadToken)return;loading.textContent='Картинка не загрузилась. Нажми ↻, чтобы повторить.';world.setAttribute('aria-busy','false');};
 road.src=cfg.src;if(road.complete&&road.naturalWidth>0)road.onload();
 const nextScene = scenes[index + 1];
 if (nextScene) {
   const preload = new Image();
   preload.src = nextScene.src;
 }
}
document.getElementById('replay').onclick=()=>{if(!sceneReady){activateScene(sceneIndex);return;}elapsed=0;lastFrame=null;drawScene(0);};
document.querySelectorAll('.city-occlusion').forEach(image => {
  image.src = introScene.src;
});
updateMotion();frameId=requestAnimationFrame(tick);
function focusHeading(){panel.querySelector('h1,h2')?.focus({preventScroll:true});}
function setScene(label,count,copy,index=Math.min(step,4)){document.getElementById('sceneLabel').textContent=label;document.getElementById('distance').textContent=count+' / 5';bubble.innerHTML=copy;scene.classList.remove('selected-scene');scene.dataset.step=String(step);activateScene(index);}
function intro(){clearResultScene();choices=[];step=0;selected=null;panel.dataset.view='intro';setScene('ТВОЙ ПЕРВЫЙ МАРШРУТ',0,'Все когда-то начинали.<br>Даже тот, кто сигналит.',-1);panel.innerHTML=`<div class="eyebrow">Интерактивная поездка</div><h1 tabindex="-1">Какой ты<br><em>водитель?</em></h1><p class="intro">Как ты реагируешь, когда сзади сигналят, а нужный поворот уже позади? Пройди пять ситуаций, узнай свой водительский характер и разбери правила, которые пригодятся в дороге.</p><div class="tags"><span>2–3 минуты</span><span>5 ситуаций с разбором ПДД</span></div><button class="primary" id="start">Начать поездку</button><p class="micro">Подойдёт, даже если ты ещё не водил.</p>`;document.getElementById('start').onclick=()=>{renderQuestion();focusHeading();};}
function renderQuestion(){selected=null;panel.dataset.view='question';const q=questions[step];setScene(q.place,step+1,q.bubble);panel.innerHTML=`<div class="progress" aria-label="Вопрос ${step+1} из 5">${questions.map((_,i)=>`<i class="${i<=step?'done':''}"></i>`).join('')}</div><div class="question-meta"><span>Ситуация ${step+1} из 5</span><span>Выбери свою реакцию</span></div><h2 tabindex="-1">${q.title}</h2><p>${q.desc}</p><div class="answers">${q.answers.map((a,i)=>`<button class="answer" data-answer="${i}"><span>${String.fromCharCode(65+i)}</span>${a[0]}</button>`).join('')}</div><div id="response" aria-live="polite"></div><button class="back" id="back">${step?'Предыдущая ситуация':'В начало'}</button>`;panel.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>answer(Number(b.dataset.answer)));document.getElementById('back').onclick=()=>{if(step){step--;choices.length=step;renderQuestion();focusHeading();}else intro();};}
function answer(index){if(selected!==null)return;selected=index;choices[step]=index;const q=questions[step],rule=rules[step];panel.querySelectorAll('[data-answer]').forEach(b=>{b.disabled=true;b.classList.toggle('selected',Number(b.dataset.answer)===index);});elapsed=0;lastFrame=null;document.getElementById('response').innerHTML=`<div class="feedback"><p>${q.answers[index][2]}</p><h3>Как действовать по ПДД</h3><p>${rule.text}</p><a href="${pddUrl}${rule.section}/" target="_blank" rel="noopener">ПДД РФ · ${rule.points}</a></div><button class="primary next" id="next">${step===4?'Узнать свой тип':'Следующая ситуация'}</button>`;document.getElementById('next').onclick=()=>{if(step===4)showResult();else{step++;renderQuestion();}focusHeading();};}
function calculateResult(items){const scores=[0,0,0,0];items.forEach((v,i)=>scores[questions[i].answers[v][1]]++);const highest=Math.max(...scores);return scores.indexOf(highest);}
function showResult(){panel.dataset.view='result';resultIndex=calculateResult(choices);const r=results[resultIndex];showResultScene(r);panel.innerHTML=`<div class="eyebrow">Твой результат</div><h2 tabindex="-1">${r.name}</h2><p class="result-line">${r.line}</p><p class="result-desc">${r.text}</p><div class="tip"><b>${r.tip}</b><p>${r.learn}</p></div><div class="enroll"><label for="city">Где тебе удобно учиться?</label><select id="city"><option>Псков</option><option>Печоры</option><option>Порхов</option></select><p id="offer"></p><a class="primary" id="enroll" target="_top" href="https://vk.ru/im?media=&amp;sel=-180601391">Написать автошколе ВОА</a><p class="micro">Откроется диалог с автошколой во ВКонтакте.<br>Напиши свой город, и мы подберём группу.</p></div><div class="secondary-actions"><button class="back" id="share">Поделиться результатом</button><button class="back" id="restart">Пройти ещё раз</button></div><div class="share-msg" id="shareMessage" role="status"></div><p class="micro">Это игровой портрет по твоим ответам, а не оценка навыков или готовности к вождению.</p>`;document.getElementById('city').onchange=offer;offer();document.getElementById('restart').onclick=()=>{intro();focusHeading();};document.getElementById('share').onclick=shareResult;
 if (matchMedia('(max-width: 760px)').matches) scene.scrollIntoView({block:'start'});
}
function offer(){const city=document.getElementById('city').value;document.getElementById('offer').textContent=`Автошкола ВОА · ${city}. Узнай о ближайшем наборе, стоимости и подходящем графике обучения.`;}
async function shareResult(){const r=results[resultIndex];const text=`Я — ${r.name.toLowerCase()}! ${r.line} А какой водитель ты?`;const url=location.origin+location.pathname;try{if(navigator.share){await navigator.share({title:'Какой ты водитель? — ВОА',text,url});}else if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text+' '+url);document.getElementById('shareMessage').textContent='Результат и ссылка скопированы.';}else{document.getElementById('shareMessage').textContent=text+' '+url;}}catch(e){if(e.name!=='AbortError')document.getElementById('shareMessage').textContent='Не удалось поделиться. Можно скопировать адрес сайта.';}}
intro();
