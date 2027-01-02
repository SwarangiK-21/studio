var Sf=Object.defineProperty;var Qi=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var Lh=(n,e)=>{for(var t in e)Sf(n,t,{get:e[t],enumerable:!0})};var yt,O,Ue,be,Ie,L,bf,es,wf,wl,Uh,Fh,en,ts,Tf,Xs,Oh,Ys,bt,Tl,Qe,ea,ta,it,Oi,ei,Nh,Bh,qs=Qi(()=>{yt={wing:{L:44400,D:23800,unitD:10600,corridor:2600},wall:{structural:200,external:200,party:200,partition:100,shaft:100,retaining:300},blade:{t:200,len:1400},slab:200,falseCeiling:250,levels:{B2:-7260,B1:-3630,G:0,F1:4950,typ:3300,terrace:37950,parapet:1200},stair:{flight:1300,risers:20,riser:165,tread:300,landing:1300,ground:{risers:30,flights:3},basement:{risers:22,tread:280,landing:1250,flight:1250}},lifts:{P:{name:"Passenger lift",cabin:[1600,1500,2400],door:1e3,load:"13 persons, 1,000 kg"},S:{name:"Service and fire lift",cabin:[1500,2400,2400],door:1200,load:"stretcher size, 1,600 kg"}},doors:{D1:["Main entrance, solid teak-veneer, fire rated",1200,2400],D2:["Bedroom door",900,2400],D3:["Bathroom and utility door",800,2100],D4:["Cased opening, no leaf",0,2400],FD:["Fire door, self closing",1100,2100],LD:["Lift landing door",1e3,2100],GD:["Glazed entrance or garden door",0,2700],SD:["Service door",0,2100],RL:["Open side with glass railing",0,2900]},windows:{W1:["Sliding glass door to balcony",2400,0],W2:["Bedroom window",1650,600],W3:["Bathroom window, frosted",900,1500],W4:["Kitchen or utility window",1200,1100],W5:["Corridor window",1800,600],W6:["Full-height glazing",3300,300],W7:["Window to ventilation shaft",900,1500]}},O=(n,e,t,i)=>[n,e,t,i],Ue=(n,e,t,...i)=>({id:n,name:e,use:t,parts:i}),be=(n,e,t,i,s="a",r=0)=>({axis:"h",at:n,a:e,b:t,type:i,hinge:s,into:r}),Ie=(n,e,t,i,s="a",r=0)=>({axis:"v",at:n,a:e,b:t,type:i,hinge:s,into:r}),L=(n,e,t,i,s,r,a="s")=>({type:n,label:e,r:[t,i,s,r],face:a}),bf=(n,e)=>e.map(t=>({...t,r:[n-t.r[2],t.r[1],n-t.r[0],t.r[3]],face:{e:"w",w:"e"}[t.face]??t.face})),es={rooms:[Ue("master","Master bedroom","bed",O(0,0,4400,5200)),Ue("dress","Dressing room","store",O(0,5200,4400,7800)),Ue("mbath","Master bathroom","bath",O(0,7800,4400,10600)),Ue("bed2","Bedroom 2","bed",O(4400,0,7900,4600),O(4400,4600,5600,6500)),Ue("bath2","Bathroom 2","bath",O(5600,4600,7650,6500)),Ue("S1","Plumbing shaft","shaft",O(7650,4600,8150,6500)),Ue("bath3","Bathroom 3","bath",O(8150,4600,10200,6500)),Ue("bed3","Bedroom 3","bed",O(7900,0,11400,4600),O(10200,4600,11400,6500)),Ue("pass","Passage","circ",O(4400,6500,11400,7800)),Ue("powder","Common bathroom","bath",O(4400,7800,6200,10600)),Ue("util","Utility","util",O(6200,7800,7900,10600)),Ue("kitchen","Kitchen","kitchen",O(7900,7800,11400,10600))],openings:[be(0,900,3500,"W1"),Ie(0,2e3,3800,"W2"),Ie(0,6200,7e3,"W3"),Ie(0,8400,9200,"W3"),be(5200,500,1400,"D4"),be(7800,500,1300,"D3","a",1),Ie(4400,6650,7550,"D2","b",-1),be(0,4900,7400,"W2"),be(0,8400,10900,"W2"),be(6500,4550,5450,"D2","a",-1),Ie(5600,4700,5500,"D3","a",1),be(6500,10350,11250,"D2","b",-1),Ie(10200,4700,5500,"D3","a",-1),be(7800,4650,5450,"D3","a",1),be(10600,4900,5500,"W3"),Ie(7900,7950,8750,"SD"),be(10600,6700,7500,"W4"),be(10600,8800,10600,"W4"),Ie(11400,7900,8900,"D4")],furniture:[L("bed","King bed",2250,1700,4300,3550,"w"),L("side","Bedside table",3850,1200,4300,1650,"w"),L("side","Bedside table",3850,3600,4300,4050,"w"),L("console","TV console",100,2e3,500,3800,"e"),L("rug","Rug",1500,1300,3800,3950),L("dresser","Dressing table",2300,4700,3500,5150,"n"),L("chair","Armchair",150,950,900,1700,"e"),L("wardrobe","Wardrobe",1600,5250,4250,5850,"s"),L("wardrobe","Wardrobe",1500,7150,3250,7750,"n"),L("tub","Bathtub",100,9700,1800,10500,"n"),L("wc","Toilet",2250,9850,2650,10500,"n"),L("shower","Shower enclosure",3200,9500,4300,10500,"w"),L("basin2","Double washbasin",3750,7900,4300,9400,"w"),L("bed","Queen bed",5800,1300,7850,2900,"w"),L("side","Bedside table",7450,830,7850,1250,"w"),L("side","Bedside table",7450,2950,7850,3370,"w"),L("wardrobe","Wardrobe",5700,3950,7800,4550,"n"),L("desk","Study desk",4500,1400,5050,2600,"e"),L("stool","Chair",5060,1780,5440,2220,"w"),L("bed","Queen bed",7950,1300,1e4,2900,"e"),L("side","Bedside table",7950,830,8350,1250,"e"),L("side","Bedside table",7950,2950,8350,3370,"e"),L("wardrobe","Wardrobe",8e3,3950,10100,4550,"n"),L("desk","Study desk",10750,1400,11300,2600,"w"),L("stool","Chair",10360,1780,10740,2220,"e"),L("shower","Shower enclosure",6700,4650,7600,5750,"w"),L("wc","Toilet",7150,5800,7550,6450,"n"),L("basin","Washbasin",5680,5950,6330,6450,"n"),L("shower","Shower enclosure",8200,4650,9100,5750,"e"),L("wc","Toilet",8250,5800,8650,6450,"n"),L("basin","Washbasin",9470,5950,10120,6450,"n"),L("shower","Shower enclosure",5250,9500,6150,10500,"w"),L("wc","Toilet",4600,9850,5e3,10500,"n"),L("basin","Washbasin",5650,8e3,6150,8800,"w"),L("washer","Washing machine",6250,9900,6850,10500,"n"),L("usink","Utility sink",6900,9950,7800,10500,"n"),L("tall","Tall storage",6250,8200,6650,9700,"e"),L("counter","Counter with sink",7950,9900,11300,10500,"n"),L("hob","Hob and chimney",7950,8850,8550,9900,"e"),L("fridge","Refrigerator",9200,7850,1e4,8450,"s"),L("tall","Tall unit with ovens",1e4,7850,10600,8450,"s")],lights:[]},wf=[...es.furniture.filter(n=>!["bed","side","desk","stool","tub","dresser","console","rug","chair"].includes(n.type)),L("bed","King bed",1900,3050,3950,5100,"n"),L("side","Bedside table",1440,4650,1850,5100,"n"),L("side","Bedside table",4e3,4650,4300,5100,"n"),L("rug","Rug",1500,2300,4200,4500),L("dresser","Dressing table",3850,700,4300,2e3,"w"),L("console","Low sideboard",100,2e3,500,3800,"e"),L("chair","Armchair",200,800,1e3,1600,"e"),L("tub","Bathtub",100,8750,900,10450,"e"),L("bed","Queen bed",4500,1300,6550,2900,"e"),L("side","Bedside table",4500,830,4900,1250,"e"),L("side","Bedside table",4500,2950,4900,3370,"e"),L("console","TV console",7450,1200,7850,3e3,"w"),L("rug","Rug",5200,1e3,7200,3200),L("bed","Queen bed",9250,1300,11300,2900,"w"),L("side","Bedside table",10900,830,11300,1250,"w"),L("side","Bedside table",10900,2950,11300,3370,"w"),L("console","TV console",7950,1200,8350,3e3,"e"),L("rug","Rug",8600,1e3,10600,3200)],wl={"3B":{name:"3 BHK corner",bhk:3,W:16200,D:10600,entry:"foyer",thickX:[4400,11400],rooms:[...es.rooms,Ue("living","Living room","living",O(11400,0,16200,5900),O(11400,5900,15600,6500)),Ue("S4","Service shaft","shaft",O(15600,5900,16200,6500)),Ue("dining","Dining","living",O(11400,6500,16200,9e3)),Ue("foyer","Entrance foyer","circ",O(11400,9e3,16200,10600))],open:[["living","dining"],["dining","foyer"],["dining","pass"]],openings:[...es.openings,be(0,11900,15700,"W1"),be(10600,13800,15e3,"D1","a",-1)],balconies:[{id:"bal1",name:"Living balcony",r:O(11400,-2e3,16200,0)},{id:"bal2",name:"Master balcony",r:O(0,-1500,4400,0)}],furniture:[...es.furniture,L("sofa","Three-seat sofa",15150,1600,16100,4e3,"w"),L("tv","TV unit and wall panel",11500,1600,11950,4e3,"e"),L("table","Centre table",13600,2200,14300,3400),L("rug","Rug",12700,1200,15300,4400),L("chair","Armchair",13050,4750,13850,5550,"n"),L("chair","Armchair",14150,4750,14950,5550,"n"),L("dining6","Six-seat dining table",13e3,6850,15e3,8650),L("tall","Crockery unit",15700,6850,16100,8650,"w"),L("shoe","Shoe cabinet",15700,9300,16100,10400,"w"),L("pooja","Pooja unit",11550,9450,12100,10400,"e")]},"4B":{name:"4 BHK residence",bhk:4,W:22200,D:10600,entry:"foyer",thickX:[4400,11400,16200],rooms:[...es.rooms,Ue("bed4","Bedroom 4","bed",O(11400,0,16200,4600),O(11400,4600,12600,6500)),Ue("walkin","Walk-in wardrobe","store",O(12600,4600,14100,6500)),Ue("bath4","Bathroom 4","bath",O(14100,4600,16200,5900),O(14100,5900,15600,6500)),Ue("S4","Service shaft","shaft",O(15600,5900,16200,6500)),Ue("living","Living room","living",O(16200,0,22200,6500)),Ue("dining","Dining","living",O(11400,6500,16200,10600)),Ue("lounge","Family lounge","living",O(17400,8400,19700,10600),O(16200,6500,19700,8400)),Ue("V","Ventilation shaft","shaft",O(16200,8400,17400,10600)),Ue("foyer","Entrance foyer","circ",O(19700,6500,22200,10600))],open:[["living","lounge"],["living","foyer"],["lounge","foyer"],["dining","lounge"],["dining","pass"]],openings:[...es.openings,be(0,12e3,15600,"W1"),be(0,16500,19e3,"W1"),be(0,20400,21900,"W1"),be(6500,11600,12500,"D2","a",-1),be(4600,12700,13500,"D4"),be(4600,14250,15050,"D3","a",1),be(10600,20600,21800,"D1","b",-1)],balconies:[{id:"bal1",name:"Living balcony",r:O(16200,-2e3,22200,0)},{id:"bal3",name:"Bedroom 4 balcony",r:O(11400,-2e3,16200,0)},{id:"bal2",name:"Master balcony",r:O(0,-1500,4400,0)}],furniture:[...wf,L("bed","King bed",14050,1300,16100,3150,"w"),L("side","Bedside table",15650,800,16100,1250,"w"),L("side","Bedside table",15650,3200,16100,3650,"w"),L("console","TV console",11500,1400,11900,3e3,"e"),L("rug","Rug",13300,900,15600,3500),L("chair","Armchair",11550,350,12300,1100,"e"),L("wardrobe","Walk-in wardrobe",13450,4650,14050,6450,"w"),L("shower","Shower enclosure",15150,4650,16100,5750,"w"),L("basin","Washbasin",14170,5950,14820,6450,"n"),L("wc","Toilet",14950,5800,15350,6450,"n"),L("sofa","Four-seat sofa",16350,1700,17350,4700,"e"),L("rug","Rug",16900,1200,20600,5300),L("table","Centre table",18300,2500,19100,3900),L("sofa","Two-seat sofa",17900,5200,19700,6100,"n"),L("chair","Armchair",20500,5e3,21300,5800,"n"),L("tv","TV unit and wall panel",21650,1800,22100,4600,"w"),L("dining8","Eight-seat dining table",12600,7350,15200,9250),L("tall","Crockery unit",12400,10050,15e3,10500,"n"),L("sofa","Lounge sofa",17500,9550,19300,10450,"n"),L("table","Low table",17900,8650,18900,9150),L("tall","Bookcase",16350,7950,17350,8350,"n"),L("shoe","Shoe cabinet",21700,7e3,22100,8400,"w"),L("pooja","Pooja unit",21550,8450,22100,9250,"w")]},"2B":{name:"2 BHK garden-court",bhk:2,W:12e3,D:10600,entry:"foyer",thickX:[],rooms:[Ue("master","Master bedroom","bed",O(0,0,3500,4600),O(2300,4600,3500,6500)),Ue("mbath","Master bathroom","bath",O(0,4600,2300,6500)),Ue("living","Living room","living",O(3500,0,8500,6500)),Ue("bed2","Bedroom 2","bed",O(8500,0,12e3,4600),O(8500,4600,9700,6500)),Ue("bath2","Bathroom 2","bath",O(9700,4600,12e3,6500)),Ue("util","Utility","util",O(0,6500,1200,8400)),Ue("V","Ventilation shaft","shaft",O(0,8400,1200,10600)),Ue("kitchen","Kitchen","kitchen",O(1200,6500,3500,10600)),Ue("dining","Dining","living",O(3500,6500,8500,9e3)),Ue("foyer","Entrance foyer","circ",O(3500,9e3,8500,10600)),Ue("study","Study nook","living",O(8500,6500,10800,8400)),Ue("powder","Powder room","bath",O(10800,6500,12e3,8400)),Ue("store","Store and pooja","store",O(8500,8400,10800,10600)),Ue("V2","Ventilation shaft","shaft",O(10800,8400,12e3,10600))],open:[["living","dining"],["dining","foyer"],["dining","study"]],openings:[be(0,400,2900,"W2"),be(0,4100,7900,"W1"),be(0,9100,11600,"W2"),Ie(3500,5500,6400,"D2","b",-1),Ie(2300,4700,5500,"D3","a",-1),Ie(8500,5500,6400,"D2","b",1),Ie(9700,4700,5500,"D3","a",1),Ie(3500,6800,7700,"D4"),Ie(1200,6700,7500,"SD"),be(8400,300,900,"W7"),Ie(1200,8900,10100,"W7"),Ie(10800,6650,7450,"D3","a",1),be(8400,11100,11700,"W7"),Ie(8500,9500,10300,"D3","b",1),be(10600,5400,6600,"D1","a",-1)],balconies:[{id:"bal1",name:"Living balcony",r:O(3500,-2e3,8500,0)}],furniture:[...(()=>{let n=[L("bed","Queen bed",100,1300,2150,3100,"e"),L("side","Bedside table",100,830,500,1250,"e"),L("side","Bedside table",100,3150,500,3570,"e"),L("wardrobe","Wardrobe",100,3950,2200,4550,"n"),L("dresser","Dressing table",3e3,1400,3450,2500,"w"),L("shower","Shower enclosure",100,4650,1100,5750,"e"),L("wc","Toilet",200,5800,600,6450,"n"),L("basin","Washbasin",1500,5950,2200,6450,"n")];return[...n,...bf(12e3,n)]})(),L("sofa","Three-seat sofa",3650,1500,4600,3900,"e"),L("tv","TV unit and wall panel",8e3,1500,8450,3900,"w"),L("table","Centre table",5500,2100,6200,3300),L("rug","Rug",4300,1100,7100,4300),L("chair","Armchair",5100,4600,5900,5400,"n"),L("chair","Armchair",6200,4600,7e3,5400,"n"),L("washer","Washing machine",100,7700,700,8350,"e"),L("hob","Counter with hob and chimney",1250,9e3,1850,10500,"e"),L("counter","Counter with sink",2850,7900,3450,10500,"w"),L("fridge","Refrigerator",1250,8250,1900,8950,"e"),L("dining6","Six-seat dining table",5e3,6850,7e3,8650),L("shoe","Shoe cabinet",3550,9300,3950,10400,"e"),L("desk","Study desk",8900,7800,10300,8350,"n"),L("stool","Chair",9380,7400,9820,7780,"s"),L("basin","Washbasin",10870,7800,11220,8350,"n"),L("wc","Toilet",11380,7700,11780,8350,"n"),L("tall","Storage shelves",10350,8500,10750,10400,"w"),L("pooja","Pooja unit",8650,8450,9450,8950,"s")]}},Uh={A:{five:[1,2,3,4,5,6],four:[7,8,9,10]},B:{five:[1,2,3,4,5],four:[6,7,8,9,10]}},Fh={five:[["3B","01",0,0,0,0,"Pool and front"],["2B","02",16200,0,0,0,"Pool"],["3B","03",44400,0,1,0,"Pool and rear"],["3B","04",44400,23800,1,1,"Garden and rear"],["3B","05",0,23800,0,1,"Garden and front"]],four:[["4B","01",0,0,0,0,"Pool and front"],["4B","02",44400,0,1,0,"Pool and rear"],["3B","03",44400,23800,1,1,"Garden and rear"],["3B","04",0,23800,0,1,"Garden and front"]]},en=(n,e,t,...i)=>({...Ue(n,e,t,...i),unit:"core",core:!0}),ts={rooms:[en("wet","Wet riser and hose cabinet","fire",O(16200,13200,17500,14900)),en("erise","Electrical riser room","elec",O(16200,14900,17500,16600)),en("drise","Data and low-voltage riser","elec",O(16200,16600,17500,18300)),en("lobL","Fire lobby 1","fire",O(17500,13200,19e3,18300)),en("st1","Emergency stair 1","stair",O(16200,18300,19e3,23800)),en("L1","Passenger lift 1","lift",O(19e3,13200,21050,16e3)),en("L2","Passenger lift 2","lift",O(21050,13200,23100,16e3)),en("L3","Service and fire lift","lift",O(23100,13200,25400,16e3)),en("sky","Sky garden and refuge","open",O(19e3,16e3,25400,23800)),en("lobR","Fire lobby 2","fire",O(25400,13200,26900,18300)),en("refuse","Refuse room","util",O(26900,13200,28200,14900)),en("wrise","Water riser","shaft",O(26900,14900,28200,16600)),en("hk","Housekeeping","util",O(26900,16600,28200,18300)),en("st2","Emergency stair 2","stair",O(25400,18300,28200,23800))],openings:[be(13200,17700,18800,"FD","a",1),be(13200,25600,26700,"FD","b",1),be(18300,17700,18800,"FD","b",1),be(18300,25600,26700,"FD","a",1),Ie(19e3,16900,18e3,"FD","a",-1),Ie(25400,16900,18e3,"FD","a",1),be(13200,19525,20525,"LD"),be(13200,21575,22575,"LD"),be(13200,23650,24850,"LD"),Ie(17500,13700,14500,"SD"),Ie(17500,15400,16200,"SD"),Ie(17500,17100,17900,"SD"),Ie(26900,13700,14500,"SD"),Ie(26900,15400,16200,"SD"),Ie(26900,17100,17900,"SD")],stairWindows:[be(23800,17e3,18200,"W5"),be(23800,26200,27400,"W5"),be(23800,19300,25100,"RL")]},Tf=[[-100,1300],[4700,5900],[9300,10700]],Xs=[...[0,4400,11400,16200,28200,33e3,4e4,44400].flatMap(n=>Tf.flatMap(([e,t])=>[O(n-100,e,n+100,t),O(n-100,23800-t,n+100,23800-e)])),...[[19200,20200],[24200,25200]].map(([n,e])=>O(n,-100,e,100)),...[[17800,19e3],[25400,26600]].map(([n,e])=>O(n,10500,e,10700))],Oh=[O(18900,13200,19100,16e3),O(20950,13200,21150,16e3),O(23e3,13200,23200,16e3),O(25300,13200,25500,16e3),O(18900,18300,19100,23800),O(25300,18300,25500,23800)],Ys={x:[[0,"1"],[4400,"2"],[11400,"3"],[16200,"4"],[28200,"5"],[33e3,"6"],[4e4,"7"],[44400,"8"]],y:[[0,"A"],[5300,"B"],[10600,"C"],[13200,"D"],[18500,"E"],[23800,"F"]]},bt=(n,e,t,i,...s)=>({...Ue(n,e,t,...s),info:i}),Tl={A:{rooms:[bt("lobby","Grand lobby and reception","lobby","Reception desk, waiting lounge, visitor sign-in, pool view",O(0,0,16200,10600)),bt("lounge","Residents\u2019 lounge and library","amenity","Reading tables, sofas, coffee counter, opens to the pool deck",O(16200,0,28200,10600)),bt("gym","Gymnasium","amenity","Cardio, strength and stretching zones with a pool view",O(28200,0,44400,10600)),bt("sec","Security and CCTV control room","service","Camera wall, access control, fire alarm panel",O(0,13200,4400,23800)),bt("office","Society management office","service","Front desk, manager cabin, meeting table",O(4400,13200,11400,23800)),bt("wcA","Visitor toilets, one accessible","bath","Two cubicles and one wheelchair toilet",O(11400,13200,16200,17600)),bt("driver","Driver waiting room","service","Seating, drinking water, opens to the service drive",O(11400,17600,16200,23800)),bt("wcB","Staff toilets and lockers","bath","Toilets, showers and lockers",O(28200,13200,33e3,17600)),bt("parcel","Parcel and delivery room","service","Parcel lockers, cold shelf, opens to the service drive",O(28200,17600,33e3,23800)),bt("staff","Staff room","service","Dining, rest and training space for staff",O(33e3,13200,4e4,23800)),bt("waste","Waste segregation room","util","Wet, dry, recyclable and e-waste bays, opens to the service drive",O(4e4,13200,44400,23800))]},B:{rooms:[bt("lobby","Grand lobby and reception","lobby","Reception desk, waiting lounge, visitor sign-in, pool view",O(0,0,16200,10600)),bt("care","Children\u2019s daycare and activity room","amenity","Play mats, craft tables, nap corner, opens to the pool garden",O(16200,0,28200,10600)),bt("games","Indoor games room","amenity","Table tennis, billiards, carrom and chess",O(28200,0,44400,10600)),bt("sec","Security office","service","Shift desk and key control",O(0,13200,4400,23800)),bt("cowork","Work lounge and meeting room","amenity","Desks, call booths and one meeting table",O(4400,13200,11400,23800)),bt("wcA","Visitor toilets, one accessible","bath","Two cubicles and one wheelchair toilet",O(11400,13200,16200,17600)),bt("driver","Driver waiting room","service","Seating, drinking water, opens to the service drive",O(11400,17600,16200,23800)),bt("wcB","Staff toilets and lockers","bath","Toilets, showers and lockers",O(28200,13200,33e3,17600)),bt("parcel","Parcel and delivery room","service","Parcel lockers, cold shelf, opens to the service drive",O(28200,17600,33e3,23800)),bt("senior","Senior citizens\u2019 room","amenity","Newspapers, cards, physiotherapy corner",O(33e3,13200,4e4,23800)),bt("waste","Waste segregation room","util","Wet, dry, recyclable and e-waste bays, opens to the service drive",O(4e4,13200,44400,23800))]},openings:[Ie(0,6100,9100,"GD"),Ie(0,1600,4400,"W6"),be(0,700,4e3,"W6"),be(0,5e3,10800,"W6"),be(0,12e3,15600,"GD"),be(0,16800,19e3,"W6"),be(0,20600,23800,"GD"),be(0,25400,27600,"W6"),be(0,28800,32400,"W6"),be(0,33600,39400,"W6"),be(0,40600,43800,"W6"),Ie(44400,1600,4400,"W6"),be(10600,12400,15400,"GD"),be(10600,21200,23200,"GD"),be(10600,29600,31400,"GD"),Ie(0,11e3,12800,"GD"),Ie(44400,11e3,12800,"GD"),be(13200,1700,2700,"SD"),be(13200,7400,8400,"GD"),be(13200,13300,14300,"SD"),be(13200,30100,31100,"SD"),be(13200,36e3,37e3,"SD"),be(13200,41700,42700,"SD"),be(23800,800,3600,"W5"),be(23800,5200,10600,"W5"),be(23800,12800,14800,"SD"),be(23800,29600,31600,"SD"),be(23800,33800,39200,"W5"),be(23800,41200,43200,"SD"),be(23800,17050,18150,"FD","a",1),be(23800,26250,27350,"FD","b",1),be(23800,20200,24200,"GD"),Ie(19e3,21900,23e3,"FD","b",1),Ie(25400,21900,23e3,"FD","b",-1)]},Qe=(n,e,t,...i)=>Ue(n,e,t,...i),ea=[Qe("aisle1","Drive aisle","drive",O(4400,0,11400,23800)),Qe("aisle2","Drive aisle","drive",O(33e3,0,4e4,23800))],ta={B1:{A:[...ea,Qe("lane","Ramp lane in","drive",O(0,14300,4400,18e3)),Qe("p1","Basement security and CCTV post","service",O(0,0,4400,10600)),Qe("p2","Hose and extinguisher store","fire",O(0,10600,4400,14300)),Qe("p3","Ventilation fan room 1","util",O(0,18e3,4400,23800)),Qe("two","Two-wheeler parking","two",O(11400,0,33e3,10600)),Qe("p4","Main electrical panel room","elec",O(11400,13200,16200,23800)),Qe("p5","Fire pump room","fire",O(28200,13200,33e3,23800)),Qe("p6","Water treatment plant","util",O(4e4,0,44400,13200)),Qe("p7","Ventilation fan room 2","util",O(4e4,13200,44400,23800))],B:[...ea,Qe("lane","Ramp lane out","drive",O(0,14300,4400,18e3)),Qe("p1","Fire command and hydrant store","fire",O(0,0,4400,10600)),Qe("p2","Hose and extinguisher store","fire",O(0,10600,4400,14300)),Qe("p3","Ventilation fan room 3","util",O(0,18e3,4400,23800)),Qe("two","Two-wheeler and cycle parking","two",O(11400,0,33e3,10600)),Qe("p4","Electrical panel room, Wing B","elec",O(11400,13200,16200,23800)),Qe("p5","Battery and backup changeover room","elec",O(28200,13200,33e3,23800)),Qe("p6","Car wash bay store","service",O(4e4,0,44400,13200)),Qe("p7","Ventilation fan room 4","util",O(4e4,13200,44400,23800))]},B2:{A:[...ea,Qe("p1","EV charging panel room","elec",O(0,0,4400,10600)),Qe("p3","Maintenance workshop","service",O(0,10600,4400,23800)),Qe("stp","Sewage treatment plant","util",O(11400,0,22200,10600)),Qe("tank","Fire and domestic water tanks","water",O(22200,0,33e3,10600)),Qe("p4","Domestic water pump room","water",O(11400,13200,16200,23800)),Qe("p5","Rainwater filter and tank","water",O(28200,13200,33e3,23800)),Qe("p6","Maintenance store","service",O(4e4,0,44400,13200)),Qe("p7","Ventilation fan room 5","util",O(4e4,13200,44400,23800))],B:[...ea,Qe("p1","EV charging panel room","elec",O(0,0,4400,10600)),Qe("p3","Housekeeping store","service",O(0,10600,4400,23800)),Qe("store1","Residents\u2019 storage lockers 1","store",O(11400,0,22200,10600)),Qe("store2","Residents\u2019 storage lockers 2","store",O(22200,0,33e3,10600)),Qe("p4","Furniture and events store","store",O(11400,13200,16200,23800)),Qe("p5","Garden and pool stores","store",O(28200,13200,33e3,23800)),Qe("p6","Technician room","service",O(4e4,0,44400,13200)),Qe("p7","Ventilation fan room 6","util",O(4e4,13200,44400,23800))]},hallDoors:[Ie(11400,2200,4200,"SD"),Ie(33e3,2200,4200,"SD")],roomDoors:[Ie(4400,2e3,3200,"SD"),Ie(4400,11600,12800,"SD"),Ie(4400,20400,21600,"SD"),Ie(11400,20800,22e3,"SD"),Ie(33e3,20800,22e3,"SD"),Ie(4e4,2200,3600,"SD"),Ie(4e4,20800,22e3,"SD"),Ie(11400,11200,12600,"FD","a",1),Ie(33e3,11200,12600,"FD","a",-1)]},it={L:13e4,W:111600,wing:{A:{x:4e4,y:37800,my:1},B:{x:4e4,y:73800,my:0}},ring:[O(3e3,2500,9e3,109100),O(3e3,2500,127500,8500),O(3e3,103100,127500,109100),O(121500,2500,127500,109100)],loop:[O(9e3,25800,37e3,31800),O(31e3,31800,37e3,79800),O(9e3,79800,37e3,85800)],gates:[{id:"gin",name:"Entry gate",r:O(0,18e3,3e3,25e3),info:"7 m wide, two lanes, boom barriers, number-plate camera"},{id:"gout",name:"Exit gate",r:O(0,86600,3e3,93600),info:"7 m wide, two lanes, boom barriers"},{id:"gped",name:"Pedestrian entrance",r:O(0,54300,3e3,57300),info:"Step-free, turnstile and wicket gate"}],ramps:[{id:"rin",name:"Ramp down, entry",r:O(9e3,19650,38040,23650),dir:1,from:"G",to:"B1"},{id:"rout",name:"Ramp up, exit",r:O(9e3,87950,38040,91950),dir:-1,from:"B1",to:"G"}],flankRamps:[{id:"f1",name:"Ramp down to basement 2",r:O(52e3,9700,81040,13700),dir:1},{id:"f2",name:"Ramp up to basement 1",r:O(52e3,97900,81040,101900),dir:-1}],basement:{outline:[[24e3,37800],[38e3,37800],[38e3,9500],[91400,9500],[91400,37800],[108350,37800],[108350,73800],[91400,73800],[91400,102100],[38e3,102100],[38e3,73800],[24e3,73800]],bay:[2500,5e3],aisle:6500,col:[600,900],cross:[[44400,51400],[73e3,8e4]],rear:[84900,91400]},places:[{id:"pool",name:"Central swimming pool",kind:"water",r:O(5e4,50800,75e3,60800),info:"25 m lap length, 1.2 m deep, underwater lights, raised 0.9 m with the deck"},{id:"kpool",name:"Children\u2019s pool",kind:"water",r:O(77e3,52800,81e3,58800),info:"0.45 m deep, shaded by a pergola"},{id:"deck",name:"Pool deck",kind:"deck",r:O(44e3,46800,82e3,64800),info:"Sun loungers, outdoor showers, ramp and steps from the garden",under:["pool","kpool","perg1"]},{id:"perg1",name:"Pool pergola",kind:"pergola",r:O(45e3,52300,49e3,59300),info:"Shaded seating at the head of the pool"},{id:"club",name:"Clubhouse",kind:"building",r:O(92e3,39800,114e3,71800),info:"Badminton court, multipurpose hall, mini theatre, yoga room, cafe and changing rooms"},{id:"water",name:"Arrival water feature",kind:"water",r:O(18e3,51800,28500,59800),info:"Still water with a low cascade facing the gate"},{id:"vis1",name:"Visitor parking 1",kind:"park",r:O(9e3,33e3,14e3,48e3),info:"6 bays of 2.5 x 5 m",bays:6},{id:"vis2",name:"Visitor parking 2",kind:"park",r:O(9e3,63600,14e3,78600),info:"6 bays of 2.5 x 5 m",bays:6},{id:"cab1",name:"Security cabin, entry",kind:"building",r:O(300,25600,2700,28800),info:"Visitor desk, intercom, CCTV screen"},{id:"cab2",name:"Security cabin, exit",kind:"building",r:O(300,82800,2700,86e3),info:"Exit check and CCTV screen"},{id:"kids",name:"Children\u2019s play area",kind:"play",r:O(91e3,13500,105e3,24500),info:"Swings, slides, climbing net on soft rubber floor"},{id:"open",name:"Open recreation court",kind:"play",r:O(106500,13500,116500,24500),info:"Skating and ball games"},{id:"senior",name:"Senior citizens\u2019 garden",kind:"garden",r:O(91e3,27e3,104e3,37e3),info:"Level paths, benches with armrests, reflexology path"},{id:"perg2",name:"Garden pergola",kind:"pergola",r:O(106500,28500,116500,35500),info:"Seating under climbing plants"},{id:"lawn",name:"Celebration lawn",kind:"lawn",r:O(91e3,75e3,116500,86500),info:"Open lawn for festivals and gatherings"},{id:"pet",name:"Pet park",kind:"garden",r:O(91e3,89e3,103e3,99500),info:"Fenced run, wash point, waste bins"},{id:"yard",name:"Transformer and generator yard",kind:"building",r:O(105500,89500,116500,99500),info:"Backup generators in sound enclosures, transformer, fuel store"}],track:{name:"Walking and jogging track",outer:O(86600,9300,120300,102300),w:1800},harvest:[[11500,12500],[11500,99e3],[119e3,5500],[119e3,106e3]],trees:{seed:11}},Oi={L:22e3,W:32e3,rooms:[Ue("bad","Badminton hall","amenity",O(5e3,0,22e3,9600)),Ue("chM","Changing room, men","bath",O(0,0,5e3,4800)),Ue("chW","Changing room, women","bath",O(0,4800,5e3,9600)),Ue("foyer","Foyer and cafe","lobby",O(0,9600,8e3,16e3),O(0,16e3,11e3,22400)),Ue("pan","Pantry","kitchen",O(8e3,9600,11e3,13e3)),Ue("wc","Toilets","bath",O(8e3,13e3,11e3,16e3)),Ue("hall","Multipurpose hall","amenity",O(11e3,9600,22e3,20400)),Ue("gal","Gallery","circ",O(11e3,20400,22e3,22400)),Ue("yoga","Yoga and meditation room","amenity",O(0,22400,11e3,32e3)),Ue("film","Mini theatre","amenity",O(11e3,22400,22e3,32e3))],open:[["foyer","gal"]],openings:[Ie(0,1800,2800,"SD"),Ie(0,6800,7800,"SD"),Ie(0,17e3,21e3,"GD"),Ie(0,11e3,15e3,"W6"),Ie(0,24e3,3e4,"W6"),be(32e3,1500,9500,"W6"),be(9600,5600,6800,"D4"),Ie(5e3,1800,2700,"D3"),Ie(5e3,6900,7800,"D3"),Ie(8e3,10800,11800,"SD"),Ie(8e3,14e3,15e3,"SD"),be(20400,15500,18500,"GD"),be(22400,4500,6500,"GD"),be(22400,12200,14e3,"GD"),Ie(22e3,20700,22100,"FD","a",1),Ie(22e3,12e3,18e3,"W6"),Ie(22e3,26e3,27100,"FD","a",1),be(0,12e3,15e3,"SD")],heights:{bad:9e3,other:4200}},ei=(n,e,t,i)=>Array.from({length:n},(s,r)=>({...i,r:[i.r[0]+r*e,i.r[1]+r*t,i.r[2]+r*e,i.r[3]+r*t]})),Nh=[L("counter","Reception desk",12900,2600,13700,6e3,"w"),L("tall","Feature wall",15700,2300,16050,6300,"w"),L("rug","Rug",5e3,1700,9900,5500),L("sofa","Lobby sofa",5300,1500,8300,2400,"s"),L("sofa","Lobby sofa",5300,4700,8300,5600,"n"),L("table","Low table",6e3,3200,7600,3900),L("chair","Armchair",9e3,2700,9800,3500,"w"),L("chair","Armchair",9e3,3800,9800,4600,"w"),L("planter","Planter",500,4900,1100,5700),L("planter","Planter",500,500,1100,1300),L("wc","Toilet",11600,16850,12e3,17500,"n"),L("wc","Toilet",12800,16850,13200,17500,"n"),L("wc","Accessible toilet",15300,16850,15700,17500,"n"),L("basin2","Washbasins",11500,13300,12900,13850,"s"),L("sofa","Waiting seats",11550,18600,12450,21400,"e"),L("tall","Water and lockers",15700,19600,16100,22e3,"w"),L("wc","Toilet",28500,16850,28900,17500,"n"),L("wc","Toilet",29600,16850,3e4,17500,"n"),L("basin2","Washbasins",28350,13300,29750,13850,"s"),L("tall","Lockers",32450,14600,32900,17200,"w"),L("tall","Parcel lockers",28350,18e3,28850,22200,"e"),L("tall","Parcel lockers",32400,19400,32900,22200,"w"),...ei(4,0,1700,L("bin","Waste bay",40200,14700,41300,15900,"e")),L("desk","Security desk",700,16500,3700,17300,"n"),L("tall","Equipment rack",3850,19300,4250,22e3,"w"),L("dining8","Meeting table",5200,19300,7800,21200),L("desk","Desk",4800,15300,6400,16100,"s"),L("desk","Desk",9200,15300,10800,16100,"s"),L("tall","Storage",10800,19300,11250,22200,"w")],Bh={A:[...Nh,L("tall","Bookshelves",16350,1500,16800,4500,"e"),L("tall","Bookshelves",16350,6100,16800,9e3,"e"),L("sofa","Sofa",17800,2e3,20200,2900,"s"),L("sofa","Sofa",17800,5e3,20200,5900,"n"),L("table","Low table",18500,3600,19500,4300),L("rug","Rug",17400,2200,20600,5700),L("dining8","Reading table",24500,6300,27100,8200),L("counter","Coffee counter",27450,1500,28050,4500,"w"),...ei(3,1300,0,L("mill","Treadmill",29e3,900,29850,2900,"n")),...ei(4,1300,0,L("mill","Cross trainer",33700,900,34550,2900,"n")),...ei(4,1e3,0,L("bike","Exercise bike",29e3,5300,29600,6500,"n")),L("rack","Multi-gym",35e3,6300,37600,8600),L("tall","Dumbbell rack",40800,9900,43800,10450,"n"),...ei(3,1100,0,L("bench","Weight bench",40900,6900,41500,8400,"n")),...ei(3,1100,0,L("mat","Exercise mat",40700,1700,41400,3600)),L("dining8","Staff dining table",34300,16300,36900,18200),L("tall","Lockers",39450,14700,39900,17700,"w"),L("sofa","Sofa",34e3,22e3,36400,22900,"n")],B:[...Nh,L("tall","Toy shelves",16350,6100,16800,9e3,"e"),L("rug","Play mat",17200,1500,20200,4500),L("dining6","Craft table",24700,1700,26700,3500),L("tall","Cubbies",27600,6100,28050,9e3,"w"),...ei(3,900,0,L("mat","Nap mat",24300,7e3,24900,8400)),L("tt","Table tennis",29200,3600,31940,5125),L("bill","Billiards table",34800,3600,37400,5e3),L("dining6","Carrom table",41e3,1700,43e3,3500),L("dining6","Chess and cards table",41e3,6500,43e3,8300),L("sofa","Sofa",34800,9450,37200,10350,"n"),L("sofa","Sofa",33300,15e3,34200,17400,"e"),L("dining6","Card table",36200,15600,38200,17400),L("sofa","Sofa",34e3,22e3,36400,22900,"n"),L("tall","Newspaper shelves",39450,14700,39900,17700,"w")]};Oi.furniture=[L("court","Badminton court",6800,1750,20200,7850),L("bench","Bench",1500,2e3,3500,2500),L("shower","Shower",150,200,1150,1300,"s"),L("shower","Shower",1250,200,2250,1300,"s"),L("wc","Toilet",4200,150,4600,800,"s"),L("basin2","Washbasins",1500,4150,3100,4700,"n"),L("bench","Bench",1500,6600,3500,7100),L("shower","Shower",150,4900,1150,6e3,"s"),L("shower","Shower",1250,4900,2250,6e3,"s"),L("wc","Toilet",4200,4900,4600,5550,"s"),L("basin2","Washbasins",1500,8950,3100,9500,"n"),L("dining6","Cafe table",900,10600,2900,12400),L("dining6","Cafe table",900,13100,2900,14900),L("counter","Cafe counter",7250,12300,7900,13700,"w"),L("sofa","Sofa",4300,15600,6700,16500,"s"),L("table","Low table",5e3,17100,6e3,17700),L("counter","Pantry counter",8100,9700,10900,10300,"s"),L("wc","Toilet",9500,13100,9900,13750,"s"),L("wc","Toilet",10400,13100,10800,13750,"s"),L("basin2","Washbasins",9300,15400,10800,15900,"n"),L("stage","Stage",13e3,9800,2e4,11600,"s"),L("chairs","Seating, 60 chairs",13e3,12800,2e4,18400,"n"),L("cinema","Recliners, 24 seats",13e3,24400,2e4,29900,"s"),L("stage","Screen",13e3,31500,2e4,31850,"n"),...ei(5,1700,0,L("mat","Yoga mat",1400,24800,2100,26700)),...ei(5,1700,0,L("mat","Yoga mat",1400,27700,2100,29600))]});function zh(n,e){let t=(e?n.flatMap(r=>e.map(a=>sa(r,a))):n).filter(r=>r[2]>r[0]&&r[3]>r[1]),i=[...new Set(t.flatMap(r=>[r[0],r[2]]))].sort((r,a)=>r-a),s=0;for(let r=0;r<i.length-1;r++){let a=t.filter(c=>c[0]<=i[r]&&c[2]>=i[r+1]).map(c=>[c[1],c[3]]).sort((c,u)=>c[0]-u[0]),o=-1/0,l=0;for(let[c,u]of a)u>o&&(l+=u-Math.max(c,o),o=u);s+=l*(i[r+1]-i[r])}return s}function Zs(n,e){let t=n.axis==="h",i=t?na:ia,s=t?ia:na,r=t?e[2]:e[3],a=t?e[3]:e[2],o=i(n.a,e),l=i(n.b,e);return{...n,at:s(n.at,e),a:Math.min(o,l),b:Math.max(o,l),hinge:r?n.hinge==="a"?"b":"a":n.hinge,into:a?-n.into:n.into}}function Rl(n,{open:e=[],thick:t=[],bare:i=new Set}={}){let s=[],r=n.flatMap((v,f)=>v.parts.map(p=>({r:p,i:f}))),a=[...new Set(r.flatMap(v=>[v.r[0],v.r[2]]))].sort((v,f)=>v-f),o=[...new Set(r.flatMap(v=>[v.r[1],v.r[3]]))].sort((v,f)=>v-f),l=a.map(()=>o.map(()=>-1));for(let{r:v,i:f}of r)for(let p=a.indexOf(v[0]);a[p]<v[2];p++)for(let _=o.indexOf(v[1]);o[_]<v[3];_++)l[p][_]!==-1&&s.push(`${n[l[p][_]].name} overlaps ${n[f].name}`),l[p][_]=f;let c=new Set(e.flatMap(([v,f])=>[v+"|"+f,f+"|"+v])),u=(v,f,p)=>t.some(_=>_.axis===v&&_.at===f&&p>_.a&&p<_.b),h=(v,f,p,_,T)=>{if(v===f)return 0;let b=n[v],E=n[f];if(!b||!E){let w=b??E;return i.has(w.key)?0:200}return i.has(b.key)&&i.has(E.key)||c.has(b.key+"|"+E.key)?0:b.unit!==E.unit||b.core||E.core||b.t200||E.t200||u(p,_,T)?200:100},d=[],g=(v,f,p)=>{let _=null;for(let[T,b,E,w,m]of p)_&&_.b===T&&_.t===E&&_.ext===(w<0||m<0)?_.b=b:(_?.t&&d.push(_),_={axis:v,at:f,a:T,b,t:E,ext:w<0||m<0});_?.t&&d.push(_)};a.forEach((v,f)=>g("v",v,o.slice(0,-1).map((p,_)=>{let T=f?l[f-1][_]:-1,b=l[f]?.[_]??-1;return[p,o[_+1],T===b?0:h(T,b,"v",v,(p+o[_+1])/2),T,b]}))),o.forEach((v,f)=>g("h",v,a.slice(0,-1).map((p,_)=>{let T=f?l[_][f-1]:-1,b=l[_][f]??-1;return[p,a[_+1],T===b?0:h(T,b,"h",v,(p+a[_+1])/2),T,b]})));let x=d.map(v=>({...v}));for(let v of d)for(let f of["a","b"]){let p=Math.max(0,...x.filter(_=>_.axis!==v.axis&&_.at===v[f]&&_.a<=v.at&&_.b>=v.at).map(_=>_.t));v[f+"2"]=v[f]+(f==="a"?-p/2:p/2)}for(let v of d)v.r=v.axis==="h"?[v.a2,v.at-v.t/2,v.b2,v.at+v.t/2]:[v.at-v.t/2,v.a2,v.at+v.t/2,v.b2];return{walls:d,errors:s}}function is(n,e){return n.flatMap(t=>{let i=e.filter(a=>a.axis===t.axis&&a.at===t.at&&a.b>t.a&&a.a<t.b).sort((a,o)=>a.a-o.a),s=t.a2,r=[];for(let a of i)a.a>s&&r.push([s,a.a]),s=Math.max(s,a.b);return s<t.b2&&r.push([s,t.b2]),r.map(([a,o])=>({...t,r:t.axis==="h"?[a,t.at-t.t/2,o,t.at+t.t/2]:[t.at-t.t/2,a,t.at+t.t/2,o]}))})}function Ef(n,e){let t=(i,s,r,a)=>Math.max(0,...e.filter(o=>o.axis===i&&o.at===s&&Math.min(o.b,a)>Math.max(o.a,r)).map(o=>o.t/2));return[n[0]+t("v",n[0],n[1],n[3]),n[1]+t("h",n[1],n[0],n[2]),n[2]-t("v",n[2],n[1],n[3]),n[3]-t("h",n[3],n[0],n[2])]}function Af(n){if(Bi[n])return Bi[n];let e=wl[n],t=e.rooms.map(c=>({...c,key:c.id,unit:n})),{walls:i,errors:s}=Rl(t,{open:e.open,thick:e.thickX.map(c=>({axis:"v",at:c,a:0,b:e.D}))}),r=t.map(c=>Cl(c,i)),a=[100,100,e.W-100,e.D-100],o=r.filter(c=>c.use==="shaft").reduce((c,u)=>c+u.parts.reduce((h,d)=>h+ln(sa(d,a)),0),0),l=e.balconies.map(c=>{let u=[c.r[0]+100,c.r[1]+100,c.r[2]-100,c.r[3]-100];return{...c,clear:u,size:[u[2]-u[0],u[3]-u[1]],net:ln(u)}});return Bi[n]={type:n,...e,rooms:r,walls:i,errors:s,balconies:l,carpet:ln(a)-o,shafts:o,balcony:l.reduce((c,u)=>c+u.net,0)}}function Bt(n,e){let t=n+e;if(Bi[t])return Bi[t];let i=[],s=[],r=[],a=[],o=[],l=[],c=[],u=new Set,h={},d=(_={})=>ts.rooms.forEach(T=>i.push({...T,key:"core."+T.id,..._[T.id]??{}}));typeof e=="number"?(Fh[Pl(n,e)].forEach(([_,T,...b])=>{let E=b.slice(0,4),w=b[4],m=wl[_],y=`${n}-${e}${T}`,P=Af(_);m.rooms.forEach(R=>i.push({...R,key:y+"."+R.id,unit:y,parts:R.parts.map(F=>Pt(F,E))})),m.open.forEach(([R,F])=>l.push([y+"."+R,y+"."+F])),m.thickX.forEach(R=>{let F=Pt([R,0,R,m.D],E);c.push({axis:"v",at:F[0],a:F[1],b:F[3]})}),m.openings.forEach(R=>s.push({...Zs(R,E),unit:y})),m.furniture.forEach(R=>r.push({...R,r:Pt(R.r,E),face:Gh(R.face,E),unit:y})),m.balconies.forEach(R=>a.push({...R,r:Pt(R.r,E),unit:y})),o.push({no:y,type:_,t:E,aspect:w,r:Pt([0,0,m.W,m.D],E),u:P})}),i.push({id:"corr",key:"corr",name:"Corridor",use:"circ",unit:"corr",parts:[[11400,10600,33e3,13200]]}),s.push({axis:"v",at:11400,a:11e3,b:12800,type:"W5",hinge:"a",into:0},{axis:"v",at:33e3,a:11e3,b:12800,type:"W5",hinge:"a",into:0}),d(),s.push(...ts.openings,...ts.stairWindows)):e==="G"?(Tl[n].rooms.forEach(_=>i.push({..._,key:_.id,unit:_.id,t200:!0})),i.push({id:"corr",key:"corr",name:"Ground gallery",use:"circ",unit:"corr",parts:[[0,10600,44400,13200]]}),d({sky:{name:"Garden hall",info:"Glazed link from the lifts to the outer garden and service drive"}}),s.push(...ts.openings,...Tl.openings),r.push(...Bh[n])):(ta[e][n].forEach(_=>{i.push({..._,key:_.id,unit:_.id,t200:!0}),["drive","two"].includes(_.use)&&u.add(_.id)}),i.push({id:"corr",key:"corr",name:"Lift lobby",use:"circ",unit:"corr",t200:!0,parts:[[11400,10600,33e3,13200]]}),d({sky:{name:"Smoke extract and ventilation plant",use:"util"}}),s.push(...ts.openings,...ta.roomDoors),e==="B2"&&s.push(...ta.hallDoors));let{walls:g,errors:x}=Rl(i,{open:l,thick:c,bare:u}),v=is(g,s),f=i.map(_=>Cl(_,g));o.forEach(_=>{let T=g.filter(b=>b.ext).reduce((b,E)=>{let w=E.axis==="h"?(E.at===_.r[1]||E.at===_.r[3])&&[_.r[0],_.r[2]]:(E.at===_.r[0]||E.at===_.r[2])&&[_.r[1],_.r[3]];return w?b+Math.max(0,Math.min(E.b,w[1])-Math.max(E.a,w[0])):b},0);_.carpet=_.u.carpet,_.balcony=_.u.balcony,_.plinth=ln(_.r)+T*100,_.builtUp=_.plinth+_.u.balconies.reduce((b,E)=>b+ln(E.r),0)});let p=zh([...i.flatMap(_=>_.parts),...g.map(_=>_.r)]);return Bi[t]={wing:n,level:e,cells:f,walls:g,wallsCut:v,openings:s,furniture:r,balconies:a,homes:o,errors:x,blades:Xs,coreWalls:Oh,gross:p,elev:cn(e),h:Js(e)}}function ra(n){let e=it.basement,t=[],i=[],[s,r]=e.bay,a=it.W/2,o=[[38100,43100,41e3],[49600,54600,50800]],l={0:[[24150,44400],[51400,73e3],[8e4,84900],[91400,108200]],1:[[24150,44400],[51400,73e3],[8e4,108200]]};o.forEach(([h,d,g],x)=>l[x].forEach(([v,f])=>{let p=v;if(f-v<6e3){[0,1].forEach(b=>t.push({r:b?[v+600,2*a-d,v+4200,2*a-h]:[v+600,h,v+4200,d],kind:"access"}));return}let T=()=>{[0,1].forEach(b=>i.push(b?[p,2*a-g-900,p+600,2*a-g]:[p,g,p+600,g+900])),p+=600};for(T();p<f;){let b=0;for(;b<3&&p+s<=f;)[0,1].forEach(E=>t.push({r:E?[p,2*a-d,p+s,2*a-h]:[p,h,p+s,d],kind:"car"})),p+=s,b++;if(p+600<=f&&T(),p+s>f)break}})),t.sort((h,d)=>h.r[1]-d.r[1]||h.r[0]-d.r[0]).forEach((h,d)=>{h.no=`${n}-${String(d+1).padStart(3,"0")}`,n==="B2"&&h.kind==="car"&&h.r[1]>48e3&&h.r[1]<6e4&&(h.kind="ev")});let c=[[24e3,43100,108350,49600],[24e3,62e3,108350,68500],...e.cross.map(([h,d])=>[h,37800,d,73800]),[84900,9500,91400,43100],[84900,68500,91400,102100],[44400,9500,51400,14e3],[44400,97600,51400,102100]],u=[];for(let h of["A","B"])if(n==="B1")for(let d of[300,3700,7100])for(let g=11800;g+900<=32600;g+=900){let x=[g,d,g+900,d+2e3];Xs.some(v=>Al(v,x,1))||u.push({r:kt(h,x),wing:h})}return{bays:t,cols:i,aisles:c,two:u}}function Hh(n){let e=0;return n.forEach((t,i)=>{let s=n[(i+1)%n.length];e+=t[0]*s[1]-s[0]*t[1]}),Math.abs(e/2)}function rs(){let n=it.trees.seed,e=()=>(n=n*16807%2147483647)/2147483647,t=[],i=it.track.outer,s=it.track.w,r=[[i[0],i[1],i[2],i[1]+s],[i[0],i[3]-s,i[2],i[3]],[i[0],i[1],i[0]+s,i[3]],[i[2]-s,i[1],i[2],i[3]]],a=[...it.ring,...it.loop,...r,...it.ramps.map(o=>o.r),...it.places.map(o=>o.r),...["A","B"].map(o=>kt(o,[-3e3,-3200,47400,26500])),[0,53e3,18e3,58600],[37e3,52500,44e3,59100],[82e3,52500,92e3,59100],...it.gates.map(o=>o.r)];for(let o=0;o<9e3&&t.length<190;o++){let l=900+e()*(it.L-1800),c=900+e()*(it.W-1800),u=1300+e()*1300,h=[l-u*.6,c-u*.6,l+u*.6,c+u*.6];a.some(d=>Al(d,h))||t.some(d=>Math.hypot(d.x-l,d.y-c)<(d.r+u)*.85)||t.push({x:Math.round(l),y:Math.round(c),r:Math.round(u)})}return{list:t,trackR:r}}function Wh(){let n={homes:0,mix:{"2B":0,"3B":0,"4B":0},floors:[]};for(let e of["A","B"])for(let t of Rf(e).slice(2)){let i=Bt(e,t);i.homes.forEach(s=>{n.homes++,n.mix[s.type]++}),n.floors.push({wing:e,level:t,gross:i.gross,homes:i.homes.length,carpet:i.homes.reduce((s,r)=>s+r.carpet,0)})}return n.needCars=n.mix["2B"]+2*(n.mix["3B"]+n.mix["4B"]),n}function aa(n,e){let t=Bt(n,e);return n==="B"?t:Bi["v"+n+e]??=(()=>{let i=[0,yt.wing.D,0,1];return{...t,cells:t.cells.map(s=>Xh(s,i)),walls:t.walls.map(s=>El(s,i)),wallsCut:t.wallsCut.map(s=>El(s,i)),openings:t.openings.map(s=>Zs(s,i)),furniture:t.furniture.map(s=>$h(s,i)),balconies:t.balconies.map(s=>({...s,r:Pt(s.r,i)})),blades:t.blades.map(s=>Pt(s,i)),coreWalls:t.coreWalls.map(s=>Pt(s,i)),homes:t.homes.map(s=>({...s,r:Pt(s.r,i)}))}})()}function oa(n,e){let t=e.u,i=e.t[2],s=(e.t[3]?1:0)^(n==="A"?1:0),r=[i?t.W:0,s?t.D:0,i,s];return{...t,mx:i,my:s,tr:r,rooms:t.rooms.map(a=>Xh(a,r)),walls:t.walls.map(a=>El(a,r)),openings:t.openings.map(a=>Zs(a,r)),furniture:t.furniture.map(a=>$h(a,r)),balconies:t.balconies.map(a=>({...a,r:Pt(a.r,r),clear:Pt(a.clear,r)}))}}var kh,ln,sa,Al,na,ia,Pt,Gh,ns,Vh,Cl,Bi,Rf,Pl,cn,Js,ss,kt,$h,Xh,El,Yh,Il,la=Qi(()=>{qs();kh=10.7639,ln=n=>Math.max(0,n[2]-n[0])*Math.max(0,n[3]-n[1]),sa=(n,e)=>[Math.max(n[0],e[0]),Math.max(n[1],e[1]),Math.min(n[2],e[2]),Math.min(n[3],e[3])],Al=(n,e,t=0)=>Math.min(n[2],e[2])-Math.max(n[0],e[0])>t&&Math.min(n[3],e[3])-Math.max(n[1],e[1])>t;na=(n,e)=>e[2]?e[0]-n:e[0]+n,ia=(n,e)=>e[3]?e[1]-n:e[1]+n,Pt=(n,e)=>{let t=na(n[0],e),i=na(n[2],e),s=ia(n[1],e),r=ia(n[3],e);return[Math.min(t,i),Math.min(s,r),Math.max(t,i),Math.max(s,r)]},Gh=(n,e)=>e[2]&&{e:"w",w:"e"}[n]||e[3]&&{n:"s",s:"n"}[n]||n;ns=(n,e=200)=>n.axis==="h"?[n.a,n.at-e/2,n.b,n.at+e/2]:[n.at-e/2,n.a,n.at+e/2,n.b],Vh=n=>{if(!n.into)return null;let e=n.b-n.a,t=n.into>0?[n.at,n.at+e]:[n.at-e,n.at];return n.axis==="h"?[n.a,t[0],n.b,t[1]]:[t[0],n.a,t[1],n.b]};Cl=(n,e)=>{let t=n.parts.map(s=>Ef(s,e)),i=e.filter(s=>n.parts.some(r=>Al(s.r,r))).map(s=>s.r);return{...n,clear:t,size:[t[0][2]-t[0][0],t[0][3]-t[0][1]],net:n.parts.reduce((s,r)=>s+ln(r),0)-zh(i,n.parts)}},Bi={};Rf=n=>["B2","B1","G",...Array.from({length:10},(e,t)=>t+1)],Pl=(n,e)=>Uh[n].five.includes(e)?"five":"four",cn=n=>n==="G"?0:n==="B1"?yt.levels.B1:n==="B2"?yt.levels.B2:yt.levels.F1+(n-1)*yt.levels.typ,Js=n=>n==="G"?4950:typeof n=="number"?3300:3630;ss=()=>{let n=Oi.rooms.map(i=>({...i,key:i.id,unit:"club"})),{walls:e,errors:t}=Rl(n,{open:Oi.open});return{rooms:n.map(i=>Cl(i,e)),walls:e,errors:t,wallsCut:is(e,Oi.openings),openings:Oi.openings,furniture:Oi.furniture}},kt=(n,e)=>{let t=it.wing[n];return Pt(e,[t.x,t.y,0,t.my])};$h=(n,e)=>({...n,r:Pt(n.r,e),face:Gh(n.face,e)}),Xh=(n,e)=>({...n,parts:n.parts.map(t=>Pt(t,e)),clear:n.clear.map(t=>Pt(t,e))}),El=(n,e)=>{let t=Pt(n.r,e),i=n.axis==="h",s=Pt(i?[n.a,n.at,n.b,n.at]:[n.at,n.a,n.at,n.b],e);return{...n,r:t,at:i?s[1]:s[0],a:i?s[0]:s[1],b:i?s[2]:s[3]}};Yh=(n,e)=>{let t=it.wing[n].y-(n==="A"?yt.wing.D:0),i=it.wing[n].x;return[e[0]+i,e[1]+t,e[2]+i,e[3]+t]};Il=(n,e)=>{let t=e.r[1]<9e3,i=n==="A"===t?"east":"west";return e.r[0]===0?i+" and south":e.r[2]===yt.wing.L?i+" and north":i}});function Of(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function kf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fd(){let n=ur("canvas");return n.style.display="block",n}function Wc(...n){let e="THREE."+n.shift();Ts?Ts("log",e,...n):console.log(e,...n)}function pd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ze(...n){n=pd(n);let e="THREE."+n.shift();if(Ts)Ts("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Fe(...n){n=pd(n);let e="THREE."+n.shift();if(Ts)Ts("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Wn(...n){let e=n.join(" ");e in iu||(iu[e]=!0,ze(...n))}function md(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Bs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function $c(n,e){return(n%e+e)%e}function zf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Gf(n,e,t){return n!==e?(t-n)/(e-n):0}function or(n,e,t){return(1-t)*n+t*e}function Vf(n,e,t,i){return or(n,e,1-Math.exp(-t*i))}function Hf(n,e=1){return e-Math.abs($c(n,e*2)-e)}function Wf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $f(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Xf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Yf(n,e){return n+Math.random()*(e-n)}function qf(n){return n*(.5-Math.random())}function Zf(n){n!==void 0&&(su=n);let e=su+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jf(n){return n*ar}function Kf(n){return n*Es}function jf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Qf(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Vr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function e0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),h=r((e-i)/2),d=a((e-i)/2),g=r((i-e)/2),x=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*h,l*d,o*c);break;case"YZY":n.set(l*d,o*u,l*h,o*c);break;case"ZXZ":n.set(l*h,l*d,o*u,o*c);break;case"XZX":n.set(o*u,l*x,l*g,o*c);break;case"YXY":n.set(l*g,o*u,l*x,o*c);break;case"ZYZ":n.set(l*x,l*g,o*u,o*c);break;default:ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _d(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function xd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function t0(){let n={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=ai(s.r),s.g=ai(s.g),s.b=ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hi?hr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[cr]:{primaries:e,whitePoint:i,transfer:hr,toXYZ:au,fromXYZ:ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:au,fromXYZ:ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}function ai(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ss(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function $l(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ja.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}function Jl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function sc(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Gi.fromArray(n,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),u=i.dot(Gi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function x0(n,e,t,i,s,r,a,o){let l;if(e.side===Qt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ii,o),l===null)return null;Pa.copy(o),Pa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Pa);return c<t.near||c>t.far?null:{distance:c,point:Pa.clone(),object:n}}function Ia(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ba),n.getVertexAttribute("position",l,wa),n.getVertexAttribute("position",c,Ta);let u=x0(n,e,t,i,ba,wa,Ta,Mu);if(u){let h=new B;mr.getBarycoord(Mu,ba,wa,Ta,h),s&&(n.getVertexAttribute("uv",o,Ea),n.getVertexAttribute("uv",l,Aa),n.getVertexAttribute("uv",c,Ra),u.uv=new Pe().addScaledVector(Ea,h.x).addScaledVector(Aa,h.y).addScaledVector(Ra,h.z)),r&&(n.getVertexAttribute("uv1",o,Ea),n.getVertexAttribute("uv1",l,Aa),n.getVertexAttribute("uv1",c,Ra),u.uv1=new Pe().addScaledVector(Ea,h.x).addScaledVector(Aa,h.y).addScaledVector(Ra,h.z)),a&&(n.getVertexAttribute("normal",o,xu),n.getVertexAttribute("normal",l,yu),n.getVertexAttribute("normal",c,vu),u.normal=new B().addScaledVector(xu,h.x).addScaledVector(yu,h.y).addScaledVector(vu,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};mr.getNormal(ba,wa,Ta,d.normal),u.face=d,u.barycoord=h}return u}function Ki(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Tu(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Xt(n){let e={};for(let t=0;t<n.length;t++){let i=Ki(n[t]);for(let s in i)e[s]=i[s]}return e}function Tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function M0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}function ys(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Na(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Md(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function w0(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function T0(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Md(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=w0(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Eu(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Au(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Lu(n,e){return n.distance-e.distance}function _c(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)_c(r[a],e,t,!0)}}function Kc(n,e,t,i){let s=N0(i);switch(t){case Bc:return n*e;case Mo:return n*e/s.components*s.byteLength;case So:return n*e/s.components*s.byteLength;case Li:return n*e*2/s.components*s.byteLength;case bo:return n*e*2/s.components*s.byteLength;case kc:return n*e*3/s.components*s.byteLength;case kn:return n*e*4/s.components*s.byteLength;case wo:return n*e*4/s.components*s.byteLength;case Fr:case Or:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Br:case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eo:case Ro:return Math.max(n,16)*Math.max(e,8)/4;case To:case Ao:return Math.max(n,8)*Math.max(e,8)/2;case Co:case Po:case Do:case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Io:case zr:case No:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ko:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Go:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zo:case Jo:case Ko:return Math.ceil(n/4)*Math.ceil(e/4)*16;case jo:case Qo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Gr:case el:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N0(n){switch(n){case rn:case Nc:return{byteLength:1,components:1};case Os:case Uc:case Bn:return{byteLength:2,components:1};case yo:case vo:return{byteLength:2,components:4};case On:case xo:case _n:return{byteLength:4,components:1};case Fc:case Oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Ci,Pi,Nu,yc,Uu,Xi,Fu,Us,Ii,Qt,qn,Yi,Fs,vc,Mc,Sc,Ou,qi,Bu,ku,zu,Gu,Vu,Hu,Wu,$u,bc,wc,Xu,Yu,qu,Zu,Ju,Ku,ju,Qu,ed,za,Ga,Va,bs,Ha,Wa,$a,Xa,Tc,td,nd,Zn,Ec,Ac,Rc,Lr,Cc,Pc,Ic,Dc,ci,Di,Nr,Ur,Ya,Hn,qa,vt,_o,Lc,Kt,id,Zi,rn,Nc,Uc,Os,xo,On,_n,Bn,yo,vo,Ji,Fc,Oc,Bc,kc,kn,$n,Jn,Mo,So,Li,bo,wo,Fr,Or,Br,kr,To,Eo,Ao,Ro,Co,Po,Io,Do,Lo,zr,No,Uo,Fo,Oo,Bo,ko,zo,Go,Vo,Ho,Wo,$o,Xo,Yo,qo,Zo,Jo,Ko,jo,Qo,Gr,el,lr,Za,Ba,uc,dc,fc,pc,sd,tl,rd,hi,fn,cr,hr,ot,ka,ad,od,ld,cd,zc,hd,ud,Gc,Vc,dd,Hc,Tn,ws,Bf,iu,Ts,gd,Fn,Ht,su,ar,Es,Yc,Pe,jt,B,Hl,ru,Ve,Wl,au,ou,et,ls,Ja,n0,As,i0,Xl,nn,dt,Ka,mn,dr,ja,lt,cs,In,s0,r0,xi,da,un,lu,cu,oi,Rs,a0,hu,hs,ti,fa,er,o0,l0,uu,du,fu,pu,c0,us,Yl,ql,Zl,sn,Un,h0,Cs,yd,Dn,ki,Ye,Wt,fr,pr,Ln,ni,Kl,ii,ds,fs,mu,jl,Ql,ec,tc,nc,ic,mr,Xn,si,Nn,pa,ps,ms,gs,yi,vi,zi,tr,ma,ga,Gi,u0,At,_a,d0,Jt,gr,_r,Ut,f0,nr,rc,Si,p0,wn,ac,_s,dn,ir,Gn,xa,ya,En,oc,m0,g0,pn,_0,bi,ri,lc,va,Ma,Wi,Ps,gu,Vi,Sa,_u,ba,wa,Ta,xu,yu,vu,Ea,Aa,Ra,cc,Ca,Mu,Pa,$t,xr,yr,xs,Su,Da,bu,y0,sr,rr,Is,Hi,v0,La,wi,wu,Qa,vr,li,Mr,Sr,Ti,br,eo,wr,$i,vd,S0,b0,Yn,to,Ds,no,io,Ei,so,ro,ao,oo,gn,Ai,lo,co,ho,Tr,Ri,uo,fo,Sd,po,Er,Ar,hc,Ru,Cu,mo,Ua,Fa,Vn,Rr,Mi,Pu,Iu,Zt,Cr,mc,Pr,vs,Ms,Ls,go,Zc,E0,Jc,A0,R0,C0,P0,I0,D0,L0,Oa,gc,pt,uy,Du,Ir,Ns,xc,Dr,jc=Qi(()=>{Ci={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nu=0,yc=1,Uu=2,Xi=1,Fu=2,Us=3,Ii=0,Qt=1,qn=2,Yi=0,Fs=1,vc=2,Mc=3,Sc=4,Ou=5,qi=100,Bu=101,ku=102,zu=103,Gu=104,Vu=200,Hu=201,Wu=202,$u=203,bc=204,wc=205,Xu=206,Yu=207,qu=208,Zu=209,Ju=210,Ku=211,ju=212,Qu=213,ed=214,za=0,Ga=1,Va=2,bs=3,Ha=4,Wa=5,$a=6,Xa=7,Tc=0,td=1,nd=2,Zn=0,Ec=1,Ac=2,Rc=3,Lr=4,Cc=5,Pc=6,Ic=7,Dc=300,ci=301,Di=302,Nr=303,Ur=304,Ya=1e3,Hn=1001,qa=1002,vt=1003,_o=1004,Lc=1005,Kt=1006,id=1007,Zi=1008,rn=1009,Nc=1010,Uc=1011,Os=1012,xo=1013,On=1014,_n=1015,Bn=1016,yo=1017,vo=1018,Ji=1020,Fc=35902,Oc=35899,Bc=1021,kc=1022,kn=1023,$n=1026,Jn=1027,Mo=1028,So=1029,Li=1030,bo=1031,wo=1033,Fr=33776,Or=33777,Br=33778,kr=33779,To=35840,Eo=35841,Ao=35842,Ro=35843,Co=36196,Po=37492,Io=37496,Do=37488,Lo=37489,zr=37490,No=37491,Uo=37808,Fo=37809,Oo=37810,Bo=37811,ko=37812,zo=37813,Go=37814,Vo=37815,Ho=37816,Wo=37817,$o=37818,Xo=37819,Yo=37820,qo=37821,Zo=36492,Jo=36494,Ko=36495,jo=36283,Qo=36284,Gr=36285,el=36286,lr=2300,Za=2301,Ba=2302,uc=2303,dc=2400,fc=2401,pc=2402,sd=3200,tl=0,rd=1,hi="",fn="srgb",cr="srgb-linear",hr="linear",ot="srgb",ka=7680,ad=519,od=512,ld=513,cd=514,zc=515,hd=516,ud=517,Gc=518,Vc=519,dd=35044,Hc="300 es",Tn=2e3,ws=2001;Bf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bf.Float16Array=Float16Array);iu={},Ts=null;gd={[za]:za,[Va]:$a,[Ha]:Ha,[bs]:Wa,[Ga]:Ga,[$a]:Va,[Xa]:Xa,[Wa]:bs},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],su=1234567,ar=Math.PI/180,Es=180/Math.PI;Yc={DEG2RAD:ar,RAD2DEG:Es,generateUUID:Bs,clamp:Ze,euclideanModulo:$c,mapLinear:zf,inverseLerp:Gf,lerp:or,damp:Vf,pingpong:Hf,smoothstep:Wf,smootherstep:$f,randInt:Xf,randFloat:Yf,randFloatSpread:qf,seededRandom:Zf,degToRad:Jf,radToDeg:Kf,isPowerOfTwo:jf,ceilPowerOfTwo:Qf,floorPowerOfTwo:Vr,setQuaternionFromProperEuler:e0,normalize:xd,denormalize:_d},Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],g=r[a+1],x=r[a+2],v=r[a+3];if(h!==v||l!==d||c!==g||u!==x){let f=l*d+c*g+u*x+h*v;f<0&&(d=-d,g=-g,x=-x,v=-v,f=-f);let p=1-o;if(f<.9995){let _=Math.acos(f),T=Math.sin(_);p=Math.sin(p*_)/T,o=Math.sin(o*_)/T,l=l*p+d*o,c=c*p+g*o,u=u*p+x*o,h=h*p+v*o}else{l=l*p+d*o,c=c*p+g*o,u=u*p+x*o,h=h*p+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],g=r[a+2],x=r[a+3];return e[t]=o*x+u*h+l*g-c*d,e[t+1]=l*x+u*d+c*h-o*g,e[t+2]=c*x+u*g+o*d-l*h,e[t+3]=u*x-o*h-l*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),d=l(i/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*u*h+c*g*x,this._y=c*g*h-d*u*x,this._z=c*u*x+d*g*h,this._w=c*u*h-d*g*x;break;case"YXZ":this._x=d*u*h+c*g*x,this._y=c*g*h-d*u*x,this._z=c*u*x-d*g*h,this._w=c*u*h+d*g*x;break;case"ZXY":this._x=d*u*h-c*g*x,this._y=c*g*h+d*u*x,this._z=c*u*x+d*g*h,this._w=c*u*h-d*g*x;break;case"ZYX":this._x=d*u*h-c*g*x,this._y=c*g*h+d*u*x,this._z=c*u*x-d*g*h,this._w=c*u*h+d*g*x;break;case"YZX":this._x=d*u*h+c*g*x,this._y=c*g*h+d*u*x,this._z=c*u*x-d*g*h,this._w=c*u*h-d*g*x;break;case"XZY":this._x=d*u*h-c*g*x,this._y=c*g*h-d*u*x,this._z=c*u*x+d*g*h,this._w=c*u*h+d*g*x;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=i+o+h;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(u-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>h){let g=2*Math.sqrt(1+i-o-h);this._w=(u-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>h){let g=2*Math.sqrt(1+o-i-h);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+u)/g}else{let g=2*Math.sqrt(1+h-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ru.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hl.copy(this).projectOnVector(e),this.sub(Hl)}reflect(e){return this.sub(Hl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hl=new B,ru=new jt,Ve=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],g=i[5],x=i[8],v=s[0],f=s[3],p=s[6],_=s[1],T=s[4],b=s[7],E=s[2],w=s[5],m=s[8];return r[0]=a*v+o*_+l*E,r[3]=a*f+o*T+l*w,r[6]=a*p+o*b+l*m,r[1]=c*v+u*_+h*E,r[4]=c*f+u*T+h*w,r[7]=c*p+u*b+h*m,r[2]=d*v+g*_+x*E,r[5]=d*f+g*T+x*w,r[8]=d*p+g*b+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*r,g=c*r-a*l,x=t*h+i*d+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=h*v,e[1]=(s*c-u*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(u*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=g*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Wn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wl.makeScale(e,t)),this}rotate(e){return Wn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wl.makeRotation(-e)),this}translate(e,t){return Wn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wl=new Ve,au=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et=t0();Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ls===void 0&&(ls=ur("canvas")),ls.width=e.width,ls.height=e.height;let s=ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ls}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ai(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ai(t[i]/255)*255):t[i]=ai(t[i]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},n0=0,As=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($l(s[a].image)):r.push($l(s[a]))}else r=$l(s);i.url=r}return t||(e.images[this.uuid]=i),i}};i0=0,Xl=new B,nn=class n extends Fn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Hn,s=Hn,r=Kt,a=Zi,o=kn,l=rn,c=n.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Bs(),this.name="",this.source=new As(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ya:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ya:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Dc;nn.DEFAULT_ANISOTROPY=1;dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ze(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],g=l[5],x=l[9],v=l[2],f=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(x-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(x+f)<.1&&Math.abs(c+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(g+1)/2,E=(p+1)/2,w=(u+d)/4,m=(h+v)/4,y=(x+f)/4;return T>b&&T>E?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=w/i,r=m/i):b>E?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=y/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=y/r),this.set(i,s,r,t),this}let _=Math.sqrt((f-x)*(f-x)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(f-x)/_,this.y=(h-v)/_,this.z=(d-u)/_,this.w=Math.acos((c+g+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends Fn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new As(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Ka{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},dr=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ja=class extends nn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,u,h,d,g,x,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,h,d,g,x,v,f)}set(e,t,i,s,r,a,o,l,c,u,h,d,g,x,v,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=g,p[7]=x,p[11]=v,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),a=1/cs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,g=a*h,x=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=g+x*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=x+g*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*u,g=l*h,x=c*u,v=c*h;t[0]=d+v*o,t[4]=x*o-g,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=g*o-x,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*u,g=l*h,x=c*u,v=c*h;t[0]=d-v*o,t[4]=-a*h,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*u,g=a*h,x=o*u,v=o*h;t[0]=l*u,t[4]=x*c-g,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=g*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,g=a*c,x=o*l,v=o*c;t[0]=l*u,t[4]=v-d*h,t[8]=x*h+g,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*h+x,t[10]=d-v*h}else if(e.order==="XZY"){let d=a*l,g=a*c,x=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=a*u,t[9]=g*h-x,t[2]=x*h-g,t[6]=o*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,i){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),xi.crossVectors(i,un),xi.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),xi.crossVectors(i,un)),xi.normalize(),da.crossVectors(un,xi),s[0]=xi.x,s[4]=da.x,s[8]=un.x,s[1]=xi.y,s[5]=da.y,s[9]=un.y,s[2]=xi.z,s[6]=da.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],g=i[13],x=i[2],v=i[6],f=i[10],p=i[14],_=i[3],T=i[7],b=i[11],E=i[15],w=s[0],m=s[4],y=s[8],P=s[12],R=s[1],F=s[5],k=s[9],N=s[13],H=s[2],Y=s[6],Q=s[10],I=s[14],z=s[3],$=s[7],Z=s[11],ne=s[15];return r[0]=a*w+o*R+l*H+c*z,r[4]=a*m+o*F+l*Y+c*$,r[8]=a*y+o*k+l*Q+c*Z,r[12]=a*P+o*N+l*I+c*ne,r[1]=u*w+h*R+d*H+g*z,r[5]=u*m+h*F+d*Y+g*$,r[9]=u*y+h*k+d*Q+g*Z,r[13]=u*P+h*N+d*I+g*ne,r[2]=x*w+v*R+f*H+p*z,r[6]=x*m+v*F+f*Y+p*$,r[10]=x*y+v*k+f*Q+p*Z,r[14]=x*P+v*N+f*I+p*ne,r[3]=_*w+T*R+b*H+E*z,r[7]=_*m+T*F+b*Y+E*$,r[11]=_*y+T*k+b*Q+E*Z,r[15]=_*P+T*N+b*I+E*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],g=e[14],x=e[3],v=e[7],f=e[11],p=e[15],_=l*g-c*d,T=o*g-c*h,b=o*d-l*h,E=a*g-c*u,w=a*d-l*u,m=a*h-o*u;return t*(v*_-f*T+p*b)-i*(x*_-f*E+p*w)+s*(x*T-v*E+p*m)-r*(x*b-v*w+f*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],g=e[11],x=e[12],v=e[13],f=e[14],p=e[15],_=t*o-i*a,T=t*l-s*a,b=t*c-r*a,E=i*l-s*o,w=i*c-r*o,m=s*c-r*l,y=u*v-h*x,P=u*f-d*x,R=u*p-g*x,F=h*f-d*v,k=h*p-g*v,N=d*p-g*f,H=_*N-T*k+b*F+E*R-w*P+m*y;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/H;return e[0]=(o*N-l*k+c*F)*Y,e[1]=(s*k-i*N-r*F)*Y,e[2]=(v*m-f*w+p*E)*Y,e[3]=(d*w-h*m-g*E)*Y,e[4]=(l*R-a*N-c*P)*Y,e[5]=(t*N-s*R+r*P)*Y,e[6]=(f*b-x*m-p*T)*Y,e[7]=(u*m-d*b+g*T)*Y,e[8]=(a*k-o*R+c*y)*Y,e[9]=(i*R-t*k-r*y)*Y,e[10]=(x*w-v*b+p*_)*Y,e[11]=(h*b-u*w-g*_)*Y,e[12]=(o*P-a*F-l*y)*Y,e[13]=(t*F-i*P+s*y)*Y,e[14]=(v*T-x*E-f*_)*Y,e[15]=(u*E-h*T+d*_)*Y,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,d=r*c,g=r*u,x=r*h,v=a*u,f=a*h,p=o*h,_=l*c,T=l*u,b=l*h,E=i.x,w=i.y,m=i.z;return s[0]=(1-(v+p))*E,s[1]=(g+b)*E,s[2]=(x-T)*E,s[3]=0,s[4]=(g-b)*w,s[5]=(1-(d+p))*w,s[6]=(f+_)*w,s[7]=0,s[8]=(x+T)*m,s[9]=(f-_)*m,s[10]=(1-(d+v))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),l=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);let c=1/a,u=1/o,h=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=h,In.elements[9]*=h,In.elements[10]*=h,t.setFromRotationMatrix(In),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Tn,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),g=(i+s)/(i-s),x,v;if(l)x=r/(a-r),v=a*r/(a-r);else if(o===Tn)x=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===ws)x=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Tn,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),g=-(i+s)/(i-s),x,v;if(l)x=1/(a-r),v=a/(a-r);else if(o===Tn)x=-2/(a-r),v=-(a+r)/(a-r);else if(o===ws)x=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},cs=new B,In=new lt,s0=new B(0,0,0),r0=new B(1,1,1),xi=new B,da=new B,un=new B,lu=new lt,cu=new jt,oi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cu.setFromEuler(this),this.setFromQuaternion(cu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";Rs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a0=0,hu=new B,hs=new jt,ti=new lt,fa=new B,er=new B,o0=new B,l0=new jt,uu=new B(1,0,0),du=new B(0,1,0),fu=new B(0,0,1),pu={type:"added"},c0={type:"removed"},us={type:"childadded",child:null},Yl={type:"childremoved",child:null},ql=!0,Zl=!0,sn=class n extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new oi,i=new jt,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new Ve}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=ql,this.matrixWorldAutoUpdate=Zl,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(uu,e)}rotateY(e){return this.rotateOnAxis(du,e)}rotateZ(e){return this.rotateOnAxis(fu,e)}translateOnAxis(e,t){return hu.copy(e).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uu,e)}translateY(e){return this.translateOnAxis(du,e)}translateZ(e){return this.translateOnAxis(fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fa.copy(e):fa.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(er,fa,this.up):ti.lookAt(fa,er,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ti),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pu),us.child=e,this.dispatchEvent(us),us.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c0),Yl.child=e,this.dispatchEvent(Yl),Yl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pu),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,e,o0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,l0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ql=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Wn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl=e}};sn.DEFAULT_UP=new B(0,1,0);Un=class extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let f=t.getJointPose(v,i),p=this._getHandJoint(c,v);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),g=.02,x=.005;c.inputState.pinching&&d>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Un;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},ki={h:0,s:0,l:0};Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=$c(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Jl(a,r,e+1/3),this.g=Jl(a,r,e),this.b=Jl(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=fn){function i(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let i=yd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ai(e.r),this.g=ai(e.g),this.b=ai(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return et.workingToColorSpace(Wt.copy(this),e),Math.round(Ze(Wt.r*255,0,255))*65536+Math.round(Ze(Wt.g*255,0,255))*256+Math.round(Ze(Wt.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Wt.copy(this),t);let i=Wt.r,s=Wt.g,r=Wt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=fn){et.workingToColorSpace(Wt.copy(this),e);let t=Wt.r,i=Wt.g,s=Wt.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(ki),Dn.s===0&&(Dn.h=ki.h),ki.s===0&&(ki.h=Dn.h);let i=or(Dn.h,ki.h,t),s=or(Dn.s,ki.s,t),r=or(Dn.l,ki.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wt=new Ye;Ye.NAMES=yd;fr=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},pr=class extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ln=new B,ni=new B,Kl=new B,ii=new B,ds=new B,fs=new B,mu=new B,jl=new B,Ql=new B,ec=new B,tc=new dt,nc=new dt,ic=new dt,mr=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ln.subVectors(s,t),ni.subVectors(i,t),Kl.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(ni),l=Ln.dot(Kl),c=ni.dot(ni),u=ni.dot(Kl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,g=(c*l-o*u)*d,x=(a*u-o*l)*d;return r.set(1-g-x,x,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return tc.setScalar(0),nc.setScalar(0),ic.setScalar(0),tc.fromBufferAttribute(e,t),nc.fromBufferAttribute(e,i),ic.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(tc,r.x),a.addScaledVector(nc,r.y),a.addScaledVector(ic,r.z),a}static isFrontFacing(e,t,i,s){return Ln.subVectors(i,t),ni.subVectors(e,t),Ln.cross(ni).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Ln.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,i),fs.subVectors(r,i),jl.subVectors(e,i);let l=ds.dot(jl),c=fs.dot(jl);if(l<=0&&c<=0)return t.copy(i);Ql.subVectors(e,s);let u=ds.dot(Ql),h=fs.dot(Ql);if(u>=0&&h<=u)return t.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(ds,a);ec.subVectors(e,r);let g=ds.dot(ec),x=fs.dot(ec);if(x>=0&&g<=x)return t.copy(r);let v=g*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(fs,o);let f=u*x-g*h;if(f<=0&&h-u>=0&&g-x>=0)return mu.subVectors(r,s),o=(h-u)/(h-u+(g-x)),t.copy(s).addScaledVector(mu,o);let p=1/(f+v+d);return a=v*p,o=d*p,t.copy(i).addScaledVector(ds,a).addScaledVector(fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Nn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Nn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Nn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(e.matrixWorld),this.expandByPoint(Nn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),pa.copy(i.boundingBox)),pa.applyMatrix4(e.matrixWorld),this.union(pa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Nn),Nn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(tr),ma.subVectors(this.max,tr),ps.subVectors(e.a,tr),ms.subVectors(e.b,tr),gs.subVectors(e.c,tr),!sc(u0,ps,ms,gs,ma)))return!1;yi.subVectors(ms,ps),vi.subVectors(gs,ms),zi.subVectors(ps,gs);let t=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-zi.z,zi.y,yi.z,0,-yi.x,vi.z,0,-vi.x,zi.z,0,-zi.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-zi.y,zi.x,0];return sc(t,ps,ms,gs,ma)?(ga.crossVectors(yi,vi),t=[ga.x,ga.y,ga.z],sc(t,ps,ms,gs,ma)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Nn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Nn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new B,new B,new B,new B,new B,new B,new B,new B],Nn=new B,pa=new Xn,ps=new B,ms=new B,gs=new B,yi=new B,vi=new B,zi=new B,tr=new B,ma=new B,ga=new B,Gi=new B,u0=[1,0,0,0,1,0,0,0,1];At=new B,_a=new Pe,d0=0,Jt=class extends Fn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=dd,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?Xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_a.fromBufferAttribute(this,t),_a.applyMatrix3(e),this.setXY(t,_a.x,_a.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_d(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xd(e,this.array)}},gr=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},_r=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ut=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},f0=new Xn,nr=new B,rc=new B,Si=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):f0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nr.subVectors(e,this.center);let t=nr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(nr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nr.copy(e.center).add(rc)),this.expandByPoint(nr.copy(e.center).sub(rc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},p0=0,wn=new lt,ac=new sn,_s=new B,dn=new Xn,ir=new Xn,Gn=new B,xa=new B,ya=new B,En=class n extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Of(e)?_r:gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ve().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,i){return wn.makeTranslation(e,t,i),this.applyMatrix4(wn),this}scale(e,t,i){return wn.makeScale(e,t,i),this.applyMatrix4(wn),this}lookAt(e){return ac.lookAt(e),ac.updateMatrix(),this.applyMatrix4(ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ut(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(xa.addVectors(this.boundingBox.min,dn.min),ya.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(xa),this.boundingBox.expandByPoint(ya)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ir.setFromBufferAttribute(o),this.morphTargetsRelative?(xa.addVectors(dn.min,ir.min),ya.addVectors(dn.max,ir.max),dn.expandByPoint(xa),dn.expandByPoint(ya)):(dn.expandByPoint(ir.min),dn.expandByPoint(ir.max))}dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Gn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Gn.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(e,c),Gn.add(_s)),s=Math.max(s,i.distanceToSquared(Gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new B,l[P]=new B;let u=new B,h=new B,d=new B,g=new Pe,x=new Pe,v=new Pe,f=new B,p=new B;function _(P,R,F){c[P]=c[R]=c[F]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,F),g.fromBufferAttribute(r,P),x.fromBufferAttribute(r,R),v.fromBufferAttribute(r,F),h.sub(u),d.sub(u),x.sub(g),v.sub(g);let k=1/(x.x*v.y-v.x*x.y);isFinite(k)&&(f.copy(h).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(k),p.copy(d).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(k),o[P].add(f),o[R].add(f),o[F].add(f),l[P].add(p),l[R].add(p),l[F].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,R=T.length;P<R;++P){let F=T[P],k=F.start,N=F.count;for(let H=k,Y=Math.min(e.count,k+N);H<Y;H+=3)_(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let b=new B,E=new B,w=new B,m=new B;function y(P){w.fromBufferAttribute(s,P),m.copy(w);let R=o[P];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),E.crossVectors(m,R);let k=E.dot(l[P])<0?-1:1;a.setXYZW(P,b.x,b.y,b.z,k)}for(let P=0,R=i.count;P<R;++P)c[P]&&y(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,u=new B,h=new B;if(e)for(let d=0,g=e.count;d<g;d+=3){let x=e.getX(d+0),v=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,f),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gn.fromBufferAttribute(e,t),Gn.normalize(),e.setXYZ(t,Gn.x,Gn.y,Gn.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),g=0,x=0;for(let v=0,f=l.length;v<f;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*u;for(let p=0;p<u;p++)d[x++]=c[g++]}return new Jt(d,u,h)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let d=c[u],g=e(d,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let g=c[h];u.push(g.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,g=h.length;d<g;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},oc=new B,m0=new B,g0=new Ve,pn=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=oc.subVectors(i,t).cross(m0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(oc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||g0.getNormalMatrix(e),s=this.coplanarPoint(oc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_0=0,bi=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=Fs,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=wc,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new pn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ri=new B,lc=new B,va=new B,Ma=new B,Wi=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){lc.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(lc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(va),o=Ma.dot(this.direction),l=-Ma.dot(va),c=Ma.lengthSq(),u=Math.abs(1-a*a),h,d,g,x;if(u>0)if(h=a*l-o,d=a*o-l,x=r*u,h>=0)if(d>=-x)if(d<=x){let v=1/u;h*=v,d*=v,g=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),g=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),g=-h*h+d*(d+2*l)+c;else d<=-x?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),g=-h*h+d*(d+2*l)+c):d<=x?(h=0,d=Math.min(Math.max(-r,-l),r),g=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),g=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),g=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lc).addScaledVector(va,d),g}intersectSphere(e,t){if(e.radius<0)return null;ri.subVectors(e.center,this.origin);let i=ri.dot(this.direction),s=ri.dot(ri)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,g=e.z-a.z,x=t.x-a.x,v=t.y-a.y,f=t.z-a.z,p=i.x-a.x,_=i.y-a.y,T=i.z-a.z,b=Math.abs(l),E=Math.abs(c),w=Math.abs(u),m,y,P,R,F,k,N,H,Y,Q,I,z;if(b>=E&&b>=w?(P=l,k=h,Y=x,z=p,l>=0?(m=c,y=u,R=d,F=g,N=v,H=f,Q=_,I=T):(m=u,y=c,R=g,F=d,N=f,H=v,Q=T,I=_)):E>=w?(P=c,k=d,Y=v,z=_,c>=0?(m=u,y=l,R=g,F=h,N=f,H=x,Q=T,I=p):(m=l,y=u,R=h,F=g,N=x,H=f,Q=p,I=T)):(P=u,k=g,Y=f,z=T,u>=0?(m=l,y=c,R=h,F=d,N=x,H=v,Q=p,I=_):(m=c,y=l,R=d,F=h,N=v,H=x,Q=_,I=p)),P===0)return null;let $=m/P,Z=y/P,ne=1/P,oe=R-$*k,Se=F-Z*k,q=N-$*Y,ce=H-Z*Y,le=Q-$*z,Le=I-Z*z,ve=le*ce-Le*q,We=oe*Le-Se*le,Tt=q*Se-ce*oe;if(s){if(ve<0||We<0||Tt<0)return null}else if((ve<0||We<0||Tt<0)&&(ve>0||We>0||Tt>0))return null;let Oe=ve+We+Tt;if(Oe===0)return null;let ct=ne*(ve*k+We*Y+Tt*z);return(Oe>0?ct<0:ct>0)?null:this.at(ct/Oe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ps=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gu=new lt,Vi=new Wi,Sa=new Si,_u=new B,ba=new B,wa=new B,Ta=new B,xu=new B,yu=new B,vu=new B,Ea=new Pe,Aa=new Pe,Ra=new Pe,cc=new dt,Ca=new dt,Mu=new B,Pa=new B,$t=class extends sn{constructor(e=new En,t=new Ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ca.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(cc.fromBufferAttribute(a[c],t),o?Ca.addScaledVector(cc,h):Ca.addScaledVector(cc.sub(i),h))}i.add(Ca)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(Sa.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Sa,_u)===null||Vi.origin.distanceToSquared(_u)>(e.far-e.near)**2))&&(gu.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(gu),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let f=d[x],p=a[f.materialIndex],_=Math.max(f.start,g.start),T=Math.min(o.count,Math.min(f.start+f.count,g.start+g.count));for(let b=_,E=T;b<E;b+=3){let w=o.getX(b),m=o.getX(b+1),y=o.getX(b+2);s=Ia(this,p,e,i,c,u,h,w,m,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let f=x,p=v;f<p;f+=3){let _=o.getX(f),T=o.getX(f+1),b=o.getX(f+2);s=Ia(this,a,e,i,c,u,h,_,T,b),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let f=d[x],p=a[f.materialIndex],_=Math.max(f.start,g.start),T=Math.min(l.count,Math.min(f.start+f.count,g.start+g.count));for(let b=_,E=T;b<E;b+=3){let w=b,m=b+1,y=b+2;s=Ia(this,p,e,i,c,u,h,w,m,y),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let f=x,p=v;f<p;f+=3){let _=f,T=f+1,b=f+2;s=Ia(this,a,e,i,c,u,h,_,T,b),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};xr=class extends nn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=vt,u=vt,h,d){super(null,a,o,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yr=class extends Jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},xs=new lt,Su=new lt,Da=[],bu=new Xn,y0=new lt,sr=new $t,rr=new Si,Is=class extends $t{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xs),bu.copy(e.boundingBox).applyMatrix4(xs),this.boundingBox.union(bu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,xs),rr.copy(e.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(i),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Su.multiplyMatrices(i,xs),sr.matrixWorld=Su,sr.raycast(e,Da);for(let a=0,o=Da.length;a<o;a++){let l=Da[a];l.instanceId=r,l.object=this,t.push(l)}Da.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new xr(new Float32Array(s*this.count),s,this.count,Mo,_n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hi=new Si,v0=new Pe(.5,.5),La=new B,wi=class{constructor(e=new pn,t=new pn,i=new pn,s=new pn,r=new pn,a=new pn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Tn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],g=r[7],x=r[8],v=r[9],f=r[10],p=r[11],_=r[12],T=r[13],b=r[14],E=r[15];if(s[0].setComponents(c-a,g-u,p-x,E-_).normalize(),s[1].setComponents(c+a,g+u,p+x,E+_).normalize(),s[2].setComponents(c+o,g+h,p+v,E+T).normalize(),s[3].setComponents(c-o,g-h,p-v,E-T).normalize(),i)s[4].setComponents(l,d,f,b).normalize(),s[5].setComponents(c-l,g-d,p-f,E-b).normalize();else if(s[4].setComponents(c-l,g-d,p-f,E-b).normalize(),t===Tn)s[5].setComponents(c+l,g+d,p+f,E+b).normalize();else if(t===ws)s[5].setComponents(l,d,f,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(e){Hi.center.set(0,0,0);let t=v0.distanceTo(e.center);return Hi.radius=.7071067811865476+t,Hi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(La.x=s.normal.x>0?e.max.x:e.min.x,La.y=s.normal.y>0?e.max.y:e.min.y,La.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(La)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wu=new lt,Qa=class n{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new wi),i[s].setFromProjectionMatrix(wu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new wi),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},vr=class extends nn{constructor(e=[],t=ci,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},li=class extends nn{constructor(e,t,i=On,s,r,a,o=vt,l=vt,c,u=$n,h=1){if(u!==$n&&u!==Jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new As(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Mr=class extends li{constructor(e,t=On,i=ci,s,r,a=vt,o=vt,l,c=$n){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sr=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ti=class n extends En{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,g=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2));function x(v,f,p,_,T,b,E,w,m,y,P){let R=b/m,F=E/y,k=b/2,N=E/2,H=w/2,Y=m+1,Q=y+1,I=0,z=0,$=new B;for(let Z=0;Z<Q;Z++){let ne=Z*F-N;for(let oe=0;oe<Y;oe++){let Se=oe*R-k;$[v]=Se*_,$[f]=ne*T,$[p]=H,c.push($.x,$.y,$.z),$[v]=0,$[f]=0,$[p]=w>0?1:-1,u.push($.x,$.y,$.z),h.push(oe/m),h.push(1-Z/y),I+=1}}for(let Z=0;Z<y;Z++)for(let ne=0;ne<m;ne++){let oe=d+ne+Y*Z,Se=d+ne+Y*(Z+1),q=d+(ne+1)+Y*(Z+1),ce=d+(ne+1)+Y*Z;l.push(oe,Se,ce),l.push(Se,q,ce),z+=6}o.addGroup(g,z,P),g+=z,d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},br=class n extends En{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],g=[],x=0,v=[],f=i/2,p=0;_(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(g,2));function _(){let b=new B,E=new B,w=0,m=(t-e)/i;for(let y=0;y<=r;y++){let P=[],R=y/r,F=R*(t-e)+e;for(let k=0;k<=s;k++){let N=k/s,H=N*l+o,Y=Math.sin(H),Q=Math.cos(H);E.x=F*Y,E.y=-R*i+f,E.z=F*Q,h.push(E.x,E.y,E.z),b.set(Y,m,Q).normalize(),d.push(b.x,b.y,b.z),g.push(N,1-R),P.push(x++)}v.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){let R=v[P][y],F=v[P+1][y],k=v[P+1][y+1],N=v[P][y+1];(e>0||P!==0)&&(u.push(R,F,N),w+=3),(t>0||P!==r-1)&&(u.push(F,k,N),w+=3)}c.addGroup(p,w,0),p+=w}function T(b){let E=x,w=new Pe,m=new B,y=0,P=b===!0?e:t,R=b===!0?1:-1;for(let k=1;k<=s;k++)h.push(0,f*R,0),d.push(0,R,0),g.push(.5,.5),x++;let F=x;for(let k=0;k<=s;k++){let H=k/s*l+o,Y=Math.cos(H),Q=Math.sin(H);m.x=P*Q,m.y=f*R,m.z=P*Y,h.push(m.x,m.y,m.z),d.push(0,R,0),w.x=Y*.5+.5,w.y=Q*.5*R+.5,g.push(w.x,w.y),x++}for(let k=0;k<s;k++){let N=E+k,H=F+k;b===!0?u.push(H,H+1,N):u.push(H+1,H,N),y+=3}c.addGroup(p,y,b===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},eo=class n extends En{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new B,b=new B,E=new B;for(let w=0;w<t.length;w+=3)g(t[w+0],T),g(t[w+1],b),g(t[w+2],E),l(T,b,E,_)}function l(_,T,b,E){let w=E+1,m=[];for(let y=0;y<=w;y++){m[y]=[];let P=_.clone().lerp(b,y/w),R=T.clone().lerp(b,y/w),F=w-y;for(let k=0;k<=F;k++)k===0&&y===w?m[y][k]=P:m[y][k]=P.clone().lerp(R,k/F)}for(let y=0;y<w;y++)for(let P=0;P<2*(w-y)-1;P++){let R=Math.floor(P/2);P%2===0?(d(m[y][R+1]),d(m[y+1][R]),d(m[y][R])):(d(m[y][R+1]),d(m[y+1][R+1]),d(m[y+1][R]))}}function c(_){let T=new B;for(let b=0;b<r.length;b+=3)T.x=r[b+0],T.y=r[b+1],T.z=r[b+2],T.normalize().multiplyScalar(_),r[b+0]=T.x,r[b+1]=T.y,r[b+2]=T.z}function u(){let _=new B;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let b=f(_)/2/Math.PI+.5,E=p(_)/Math.PI+.5;a.push(b,1-E)}x(),h()}function h(){for(let _=0;_<a.length;_+=6){let T=a[_+0],b=a[_+2],E=a[_+4],w=Math.max(T,b,E),m=Math.min(T,b,E);w>.9&&m<.1&&(T<.2&&(a[_+0]+=1),b<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function g(_,T){let b=_*3;T.x=e[b+0],T.y=e[b+1],T.z=e[b+2]}function x(){let _=new B,T=new B,b=new B,E=new B,w=new Pe,m=new Pe,y=new Pe;for(let P=0,R=0;P<r.length;P+=9,R+=6){_.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),b.set(r[P+6],r[P+7],r[P+8]),w.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),y.set(a[R+4],a[R+5]),E.copy(_).add(T).add(b).divideScalar(3);let F=f(E);v(w,R+0,_,F),v(m,R+2,T,F),v(y,R+4,b,F)}}function v(_,T,b,E){E<0&&_.x===1&&(a[T]=_.x-1),b.x===0&&b.z===0&&(a[T]=E/2/Math.PI+.5)}function f(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},wr=class n extends eo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},$i=class n extends En{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=e/o,d=t/l,g=[],x=[],v=[],f=[];for(let p=0;p<u;p++){let _=p*d-a;for(let T=0;T<c;T++){let b=T*h-r;x.push(b,-_,0),v.push(0,0,1),f.push(T/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){let T=_+c*p,b=_+c*(p+1),E=_+1+c*(p+1),w=_+1+c*p;g.push(T,b,w),g.push(b,E,w)}this.setIndex(g),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(v,3)),this.setAttribute("uv",new Ut(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};vd={clone:Ki,merge:Xt},S0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S0,this.fragmentShader=b0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=M0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new Pe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[i].value=new lt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},to=class extends Yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ds=class extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tl,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},no=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},io=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Ei=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},so=class extends Ei{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fc:r=e,o=2*t-i;break;case pc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fc:a=e,l=2*i-t;break;case pc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,g=this._weightNext,x=(i-t)/(s-t),v=x*x,f=v*x,p=-d*f+2*d*v-d*x,_=(1+d)*f+(-1.5-2*d)*v+(-.5+d)*x+1,T=(-1-g)*f+(1.5+g)*v+.5*x,b=g*f-g*v;for(let E=0;E!==o;++E)r[E]=p*a[u+E]+_*a[c+E]+T*a[l+E]+b*a[h+E];return r}},ro=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*u;return r}},ao=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oo=class extends Ei{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let x=(i-t)/(s-t),v=1-x;for(let f=0;f!==o;++f)r[f]=a[c+f]*v+a[l+f]*x;return r}let d=o*2,g=e-1;for(let x=0;x!==o;++x){let v=a[c+x],f=a[l+x],p=g*d+x*2,_=h[p],T=h[p+1],b=e*d+x*2,E=u[b],w=u[b+1],m=T0(i,t,_,E,s);r[x]=Md(m,v,T,w,f)}return r}};gn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Na(e.settings)&&(i.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case lr:t=this.InterpolantFactoryMethodDiscrete;break;case Za:t=this.InterpolantFactoryMethodLinear;break;case Ba:t=this.InterpolantFactoryMethodSmooth;break;case uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ze("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Na(this.settings)&&(Eu(this.settings.inTangents,e),Eu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Na(this.settings)&&(Au(this.settings.inTangents,e),Au(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Fe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&kf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ba,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*i,d=h-i,g=h+i;for(let x=0;x!==i;++x){let v=t[h+x];if(v!==t[d+x]||v!==t[g+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*i,d=a*i;for(let g=0;g!==i;++g)t[d+g]=t[h+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Na(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Za;Ai=class extends gn{constructor(e,t,i){super(e,t,i)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=lr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;lo=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};lo.prototype.ValueTypeName="color";co=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};co.prototype.ValueTypeName="number";ho=class extends Ei{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)jt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Tr=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ho(this.times,this.values,this.getValueSize(),e)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;Ri=class extends gn{constructor(e,t,i){super(e,t,i)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=lr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;uo=class extends gn{constructor(e,t,i,s){super(e,t,i,s)}};uo.prototype.ValueTypeName="vector";fo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let g=c[h],x=c[h+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Sd=new fo,po=class{constructor(e){this.manager=e!==void 0?e:Sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};po.DEFAULT_MATERIAL_NAME="__DEFAULT";Er=class extends sn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ar=class extends Er{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hc=new lt,Ru=new B,Cu=new B,mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ru.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ru),Cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(hc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ws||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ua=new B,Fa=new jt,Vn=new B,Rr=class extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ua,Fa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Fa,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Ua,Fa,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ua,Fa,Vn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new B,Pu=new Pe,Iu=new Pe,Zt=class extends Rr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Es*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Es*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,Pu,Iu),t.subVectors(Iu,Pu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Cr=class extends Rr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mc=class extends mo{constructor(){super(new Cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pr=class extends Er{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vs=-90,Ms=1,Ls=class extends sn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(vs,Ms,e,t);s.layers=this.layers,this.add(s);let r=new Zt(vs,Ms,e,t);r.layers=this.layers,this.add(r);let a=new Zt(vs,Ms,e,t);a.layers=this.layers,this.add(a);let o=new Zt(vs,Ms,e,t);o.layers=this.layers,this.add(o);let l=new Zt(vs,Ms,e,t);l.layers=this.layers,this.add(l);let c=new Zt(vs,Ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ws)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},go=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Zc="\\[\\]\\.:\\/",E0=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",A0="[^"+Zc.replace("\\.","")+"]",R0=/((?:WC+[\/:])*)/.source.replace("WC",Jc),C0=/(WCOD+)?/.source.replace("WCOD",A0),P0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),D0=new RegExp("^"+R0+C0+P0+I0+"$"),L0=["material","materials","bones","map"],Oa=["__proto__","constructor","prototype"],gc=class{constructor(e,t,i){let s=i||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E0,"")}static parseTrackName(e){let t=D0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);L0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oa.includes(i)||Oa.includes(t.objectIndex)||Oa.includes(s)||Oa.includes(r)){Fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=gc;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];uy=new Float32Array(1),Du=new lt,Ir=class{constructor(e,t,i=0,s=1/0){this.ray=new Wi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Du.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Du),this}intersectObject(e,t=!0,i=[]){return _c(e,this,i,t),i.sort(Lu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)_c(e[s],this,i,t);return i.sort(Lu),i}};Ns=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ze(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ze(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},xc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}},Dr=class extends Fn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Wd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function F0(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,d=u.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,u,h),l.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let h=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let g=0;for(let x=1;x<d.length;x++){let v=d[g],f=d[x];f.start<=v.start+v.count+1?v.count=Math.max(v.count,f.start+f.count-v.start):(++g,d[g]=f)}d.length=g+1;for(let x=0,v=d.length;x<v;x++){let f=d[x];n.bufferSubData(u,f.start*h.BYTES_PER_ELEMENT,h,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}function rl(n,e,t){return new $r(n,{minFilter:Zi,generateMipmaps:e,type:Bn,colorSpace:cr,depthBuffer:t})}function zs(n,e,t){return new Yn({name:n,uniforms:e,vertexShader:qe.cube_vert,fragmentShader:t,side:Qt,blending:Yi,depthTest:!1,depthWrite:!1})}function bd(n){return zs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wd(n){return zs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function xg(){return zs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function vg(n,e,t,i,s,r){let a=new Ye(0),o=s===!0?0:1,l,c,u=null,h=0,d=null,g=new WeakMap,x=null;function v(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let m=w.mapping;(m===ci||m===Di||m===Nr||m===Ur)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=f(E):w=e.get(w)}return w}function f(E){let w=E.background,m=g.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(E,m));let y=E.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==y){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;x===null&&(x=new th(n)),m.renderTarget=x.fromTexture(w,y,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function p(E){let w=!1,m=v(E);m===null?T(a,o):m&&m.isColor&&(T(m,1),w=!0);let y=n.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,w){let m=v(w);m&&m.isCubeTexture?(c===void 0&&(c=new $t(new Ti(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:Ki(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($d),c.material.toneMapped=et.getTransfer(m.colorSpace)!==ot,(u!==m||h!==m.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,h=m.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new $t(new $i(2,2),new Yn({name:"BackgroundMaterial",uniforms:Ki(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=et.getTransfer(m.colorSpace)!==ot,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||h!==m.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,h=m.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function T(E,w){E.getRGB(nl,qc(n)),t.buffers.color.setClear(nl.r,nl.g,nl.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,T(a,o)},render:p,addToRenderList:_,dispose:b}}function Mg(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(F,k,N,H,Y){let Q=!1,I=h(F,H,N,k);r!==I&&(r=I,c(r.object)),Q=g(F,H,N,Y),Q&&x(F,H,N,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,b(F,k,N,H),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return n.createVertexArray()}function c(F){return n.bindVertexArray(F)}function u(F){return n.deleteVertexArray(F)}function h(F,k,N,H){let Y=H.wireframe===!0,Q=i[k.id];Q===void 0&&(Q={},i[k.id]=Q);let I=F.isInstancedMesh===!0?F.id:0,z=Q[I];z===void 0&&(z={},Q[I]=z);let $=z[N.id];$===void 0&&($={},z[N.id]=$);let Z=$[Y];return Z===void 0&&(Z=d(l()),$[Y]=Z),Z}function d(F){let k=[],N=[],H=[];for(let Y=0;Y<t;Y++)k[Y]=0,N[Y]=0,H[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:H,object:F,attributes:{},index:null}}function g(F,k,N,H){let Y=r.attributes,Q=k.attributes,I=0,z=N.getAttributes();for(let $ in z)if(z[$].location>=0){let ne=Y[$],oe=Q[$];if(oe===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(oe=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(oe=F.instanceColor)),ne===void 0||ne.attribute!==oe||oe&&ne.data!==oe.data)return!0;I++}return r.attributesNum!==I||r.index!==H}function x(F,k,N,H){let Y={},Q=k.attributes,I=0,z=N.getAttributes();for(let $ in z)if(z[$].location>=0){let ne=Q[$];ne===void 0&&($==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),$==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor));let oe={};oe.attribute=ne,ne&&ne.data&&(oe.data=ne.data),Y[$]=oe,I++}r.attributes=Y,r.attributesNum=I,r.index=H}function v(){let F=r.newAttributes;for(let k=0,N=F.length;k<N;k++)F[k]=0}function f(F){p(F,0)}function p(F,k){let N=r.newAttributes,H=r.enabledAttributes,Y=r.attributeDivisors;N[F]=1,H[F]===0&&(n.enableVertexAttribArray(F),H[F]=1),Y[F]!==k&&(n.vertexAttribDivisor(F,k),Y[F]=k)}function _(){let F=r.newAttributes,k=r.enabledAttributes;for(let N=0,H=k.length;N<H;N++)k[N]!==F[N]&&(n.disableVertexAttribArray(N),k[N]=0)}function T(F,k,N,H,Y,Q,I){I===!0?n.vertexAttribIPointer(F,k,N,Y,Q):n.vertexAttribPointer(F,k,N,H,Y,Q)}function b(F,k,N,H){v();let Y=H.attributes,Q=N.getAttributes(),I=k.defaultAttributeValues;for(let z in Q){let $=Q[z];if($.location>=0){let Z=Y[z];if(Z===void 0&&(z==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),z==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor)),Z!==void 0){let ne=Z.normalized,oe=Z.itemSize,Se=e.get(Z);if(Se===void 0)continue;let q=Se.buffer,ce=Se.type,le=Se.bytesPerElement,Le=ce===n.INT||ce===n.UNSIGNED_INT||Z.gpuType===xo;if(Z.isInterleavedBufferAttribute){let ve=Z.data,We=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Tt=Z.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Oe=0;Oe<$.locationSize;Oe++)p($.location+Oe,ve.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Oe=0;Oe<$.locationSize;Oe++)f($.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Oe=0;Oe<$.locationSize;Oe++)T($.location+Oe,oe/$.locationSize,ce,ne,We*le,(Tt+oe/$.locationSize*Oe)*le,Le)}else{if(Z.isInstancedBufferAttribute){for(let ve=0;ve<$.locationSize;ve++)p($.location+ve,Z.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ve=0;ve<$.locationSize;ve++)f($.location+ve);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ve=0;ve<$.locationSize;ve++)T($.location+ve,oe/$.locationSize,ce,ne,oe*le,oe/$.locationSize*ve*le,Le)}}else if(I!==void 0){let ne=I[z];if(ne!==void 0)switch(ne.length){case 2:n.vertexAttrib2fv($.location,ne);break;case 3:n.vertexAttrib3fv($.location,ne);break;case 4:n.vertexAttrib4fv($.location,ne);break;default:n.vertexAttrib1fv($.location,ne)}}}}_()}function E(){P();for(let F in i){let k=i[F];for(let N in k){let H=k[N];for(let Y in H){let Q=H[Y];for(let I in Q)u(Q[I].object),delete Q[I];delete H[Y]}}delete i[F]}}function w(F){if(i[F.id]===void 0)return;let k=i[F.id];for(let N in k){let H=k[N];for(let Y in H){let Q=H[Y];for(let I in Q)u(Q[I].object),delete Q[I];delete H[Y]}}delete i[F.id]}function m(F){for(let k in i){let N=i[k];for(let H in N){let Y=N[H];if(Y[F.id]===void 0)continue;let Q=Y[F.id];for(let I in Q)u(Q[I].object),delete Q[I];delete Y[F.id]}}}function y(F){for(let k in i){let N=i[k],H=F.isInstancedMesh===!0?F.id:0,Y=N[H];if(Y!==void 0){for(let Q in Y){let I=Y[Q];for(let z in I)u(I[z].object),delete I[z];delete Y[Q]}delete N[H],Object.keys(N).length===0&&delete i[k]}}}function P(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:v,enableAttribute:f,disableUnusedAttributes:_}}function Sg(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let g=0;g<u;g++)d+=c[g];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function bg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==kn&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let y=m===Bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==rn&&m!==_n&&!y&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(ze("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),f=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:b,maxSamples:E,samples:w}}function wg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new pn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let g=h.length!==0||d||i!==0||s;return s=d,i=h.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,g){let x=h.clippingPlanes,v=h.clipIntersection,f=h.clipShadows,p=n.get(h);if(!s||x===null||x.length===0||r&&!f)r?u(null):c();else{let _=r?0:i,T=_*4,b=p.clippingState||null;l.value=b,b=u(x,d,T,g);for(let E=0;E!==T;++E)b[E]=t[E];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,g,x){let v=h!==null?h.length:0,f=null;if(v!==0){if(f=l.value,x!==!0||f===null){let p=g+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(f===null||f.length<p)&&(f=new Float32Array(p));for(let T=0,b=g;T!==v;++T,b+=4)a.copy(h[T]).applyMatrix4(_,o),a.normal.toArray(f,b),f[b+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}function Pg(){return zs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ig(){return zs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dg(){return zs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Eg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Lg(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Nr||g===Ur)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let v=new $r(x.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,x=g===Nr||g===Ur,v=g===ci||g===Di;if(x||v){let f=t.get(d),p=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new al(n)),f=x?i.fromEquirectangular(d,f):i.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let _=d.image;return x&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new al(n)),f=x?i.fromEquirectangular(d):i.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",u),f.texture):null}}}return d}function o(d,g){return g===Nr?d.mapping=ci:g===Ur&&(d.mapping=Di),d}function l(d){let g=0,x=6;for(let v=0;v<x;v++)d[v]!==void 0&&g++;return g===x}function c(d){let g=d.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function u(d){let g=d.target;g.removeEventListener("dispose",u);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Ng(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Wn("WebGLRenderer: "+i+" extension not supported."),s}}}function Ug(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let f in x.attributes)e.remove(x.attributes[f]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let v=r.get(x);v&&(e.remove(v),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function u(x){let v=x.attributes;for(let f in v)e.update(v[f],n.ARRAY_BUFFER)}function h(x){let v=x.index,f=x.attributes.position,p=0;if(f===void 0)return;let _=v!==null?v.count:f.count-1,T=f.count>=65535?_r:gr,b=new T(Math.ceil(_/3)*6,1),E=b.array;if(v!==null){let m=v.array;p=v.version;for(let y=0,P=0;y<_;y+=3){let R=m[y+0],F=m[y+1],k=m[y+2];E[P++]=R,E[P++]=F,E[P++]=F,E[P++]=k,E[P++]=k,E[P++]=R}}else{p=f.version;for(let m=0,y=0;m<_;m+=3){let P=m+0,R=m+1,F=m+2;E[y++]=P,E[y++]=R,E[y++]=R,E[y++]=F,E[y++]=F,E[y++]=P}}b.version=p;let w=r.get(x);w&&e.remove(w),r.set(x,b)}function d(x){let v=r.get(x);if(v){let f=x.index;f!==null&&v.version<f.version&&h(x)}else h(x);return r.get(x)}function g(){for(let x in s){let v=s[x].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:d,dispose:g}}function Fg(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function c(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,h*a,g),t.update(d,i,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,g);let v=0;for(let f=0;f<g;f++)v+=d[f];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Og(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Bg(n,e,t){let i=new WeakMap,s=new dt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(o);if(d===void 0||d.count!==h){let P=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;g===!0&&(T=1),x===!0&&(T=2),v===!0&&(T=3);let b=o.attributes.position.count*T,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let w=new Float32Array(b*E*4*h),m=new dr(w,b,E,h);m.type=_n,m.needsUpdate=!0;let y=T*4;for(let R=0;R<h;R++){let F=f[R],k=p[R],N=_[R],H=b*E*4*R;for(let Y=0;Y<F.count;Y++){let Q=Y*y;g===!0&&(s.fromBufferAttribute(F,Y),w[H+Q+0]=s.x,w[H+Q+1]=s.y,w[H+Q+2]=s.z,w[H+Q+3]=0),x===!0&&(s.fromBufferAttribute(k,Y),w[H+Q+4]=s.x,w[H+Q+5]=s.y,w[H+Q+6]=s.z,w[H+Q+7]=0),v===!0&&(s.fromBufferAttribute(N,Y),w[H+Q+8]=s.x,w[H+Q+9]=s.y,w[H+Q+10]=s.z,w[H+Q+11]=N.itemSize===4?s.w:1)}}d={count:h,texture:m,size:new Pe(b,E)},i.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];let x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function kg(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return d}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function Gg(n,e,t,i,s,r){let a=new mn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new En;u.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let h=new to({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new $t(u,h),g=new Cr(-1,1,1,-1,0,1),x=null,v=null,f=!1,p,_=null,T=[],b=!1,E=performance.now();this.setSize=function(w,m){a.setSize(w,m),o!==null&&o.setSize(w,m),l!==null&&l.setSize(w,m);for(let y=0;y<T.length;y++){let P=T[y];P.setSize&&P.setSize(w,m)}},this.setEffects=function(w){T=w,b=T.length>0&&T[0].isRenderPass===!0;let m=a.width,y=a.height;T.length>0&&o===null&&(o=new mn(m,y,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(m,y,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new li(m,y),r===!0&&(c.format=Jn,c.type=Ji)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<T.length;R++){let F=T[R];F.setSize&&F.setSize(m,y),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(w,m){if(f||w.toneMapping===Zn&&T.length===0)return!1;if(_=m,m!==null){let y=m.width,P=m.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return b===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=Zn,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=p,f=!0;let m=performance.now(),y=(m-E)/1e3;E=m;let P=a,R=o;for(let F=0;F<T.length;F++){let k=T[F];k.enabled!==!1&&(k.render(w,R,P,y),k.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(x!==w.outputColorSpace||v!==w.toneMapping){x=w.outputColorSpace,v=w.toneMapping,h.defines={},et.getTransfer(x)===ot&&(h.defines.SRGB_TRANSFER="");let F=zg[v];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(_),w.render(d,g),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}function Gs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ad[s];if(r===void 0&&(r=new Float32Array(s),Ad[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function It(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ll(n,e){let t=Rd[e];t===void 0&&(t=new Int32Array(e),Rd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Vg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2fv(this.addr,e),Dt(t,e)}}function Wg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;n.uniform3fv(this.addr,e),Dt(t,e)}}function $g(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4fv(this.addr,e),Dt(t,e)}}function Xg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,i))return;Id.set(i),n.uniformMatrix2fv(this.addr,!1,Id),Dt(t,i)}}function Yg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,i))return;Pd.set(i),n.uniformMatrix3fv(this.addr,!1,Pd),Dt(t,i)}}function qg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(It(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,i))return;Cd.set(i),n.uniformMatrix4fv(this.addr,!1,Cd),Dt(t,i)}}function Zg(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2iv(this.addr,e),Dt(t,e)}}function Kg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3iv(this.addr,e),Dt(t,e)}}function jg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4iv(this.addr,e),Dt(t,e)}}function Qg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;n.uniform2uiv(this.addr,e),Dt(t,e)}}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;n.uniform3uiv(this.addr,e),Dt(t,e)}}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;n.uniform4uiv(this.addr,e),Dt(t,e)}}function cl(n){return n.version===0&&(n.compareFunction=Vc,n.needsUpdate=!0),n}function i_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=cl(Zd):r=qd,t.setTexture2D(e||r,s)}function s_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||jd,s)}function r_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=cl(Jd):r=Qd,t.setTextureCube(e||r,s)}function a_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Kd,s)}function o_(n){switch(n){case 5126:return Vg;case 35664:return Hg;case 35665:return Wg;case 35666:return $g;case 35674:return Xg;case 35675:return Yg;case 35676:return qg;case 5124:case 35670:return Zg;case 35667:case 35671:return Jg;case 35668:case 35672:return Kg;case 35669:case 35673:return jg;case 5125:return Qg;case 36294:return e_;case 36295:return t_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return i_;case 35679:case 36299:case 36307:return s_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return a_}}function l_(n,e){n.uniform1fv(this.addr,e)}function c_(n,e){let t=Gs(e,this.size,2);n.uniform2fv(this.addr,t)}function h_(n,e){let t=Gs(e,this.size,3);n.uniform3fv(this.addr,t)}function u_(n,e){let t=Gs(e,this.size,4);n.uniform4fv(this.addr,t)}function d_(n,e){let t=Gs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function f_(n,e){let t=Gs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function p_(n,e){let t=Gs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function m_(n,e){n.uniform1iv(this.addr,e)}function g_(n,e){n.uniform2iv(this.addr,e)}function __(n,e){n.uniform3iv(this.addr,e)}function x_(n,e){n.uniform4iv(this.addr,e)}function y_(n,e){n.uniform1uiv(this.addr,e)}function v_(n,e){n.uniform2uiv(this.addr,e)}function M_(n,e){n.uniform3uiv(this.addr,e)}function S_(n,e){n.uniform4uiv(this.addr,e)}function b_(n,e,t){let i=this.cache,s=e.length,r=ll(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=cl(Zd):a=qd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function w_(n,e,t){let i=this.cache,s=e.length,r=ll(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jd,r[a])}function T_(n,e,t){let i=this.cache,s=e.length,r=ll(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=cl(Jd):a=Qd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function E_(n,e,t){let i=this.cache,s=e.length,r=ll(t,s);It(i,r)||(n.uniform1iv(this.addr,r),Dt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Kd,r[a])}function A_(n){switch(n){case 5126:return l_;case 35664:return c_;case 35665:return h_;case 35666:return u_;case 35674:return d_;case 35675:return f_;case 35676:return p_;case 5124:case 35670:return m_;case 35667:case 35671:return g_;case 35668:case 35672:return __;case 35669:case 35673:return x_;case 5125:return y_;case 36294:return v_;case 36295:return M_;case 36296:return S_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return w_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return E_}}function Dd(n,e){n.seq.push(e),n.map[e.id]=e}function R_(n,e,t){let i=n.name,s=i.length;for(Qc.lastIndex=0;;){let r=Qc.exec(i),a=Qc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dd(t,c===void 0?new nh(o,n,e):new ih(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new sh(o),Dd(t,h)),t=h}}}function Ld(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function I_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function D_(n){et._getMatrix(Nd,et.workingColorSpace,n);let e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case hr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ud(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+I_(n.getShaderSource(e),o)}else return r}function L_(n,e){let t=D_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function U_(n,e){let t=N_[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function F_(){et.getLuminanceCoefficients(il);let n=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wr).join(`
`)}function B_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function k_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Wr(n){return n!==""}function Fd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function rh(n){return n.replace(z_,G_)}function G_(n,e){let t=qe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rh(t)}function Bd(n){return n.replace(V_,H_)}function H_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kd(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $_(n){return W_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Y_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":X_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Z_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":q_[n.combine]||"ENVMAP_BLENDING_NONE"}function J_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=$_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Y_(t),h=Z_(t),d=O_(t),g=B_(r),x=s.createProgram(),v,f,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wr).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Wr).join(`
`),f.length>0&&(f+=`
`)):(v=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wr).join(`
`),f=[kd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?qe.tonemapping_pars_fragment:"",t.toneMapping!==Zn?U_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,L_("linearToOutputTexel",t.outputColorSpace),F_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wr).join(`
`)),a=rh(a),a=Fd(a,t),a=Od(a,t),o=rh(o),o=Fd(o,t),o=Od(o,t),a=Bd(a),o=Bd(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",t.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=p+v+a,T=p+f+o,b=Ld(s,s.VERTEX_SHADER,_),E=Ld(s,s.FRAGMENT_SHADER,T);s.attachShader(x,b),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(R){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",k=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(E)||"",H=F.trim(),Y=k.trim(),Q=N.trim(),I=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,E);else{let $=Ud(s,b,"vertex"),Z=Ud(s,E,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+$+`
`+Z)}else H!==""?ze("WebGLProgram: Program Info Log:",H):(Y===""||Q==="")&&(z=!1);z&&(R.diagnostics={runnable:I,programLog:H,vertexShader:{log:Y,prefix:v},fragmentShader:{log:Q,prefix:f}})}s.deleteShader(b),s.deleteShader(E),m=new ks(s,x),y=k_(s,x)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,C_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}function j_(n){return n===Li||n===zr||n===Gr}function Q_(n,e,t,i,s,r){let a=new Rs,o=new ah,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function x(m,y,P,R,F,k){let N=R.fog,H=F.geometry,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,Q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,I=e.get(m.envMap||Y,Q),z=d[m.type],$=i.precision;m.precision!==null&&($=i.getMaxPrecision(m.precision),$!==m.precision&&ze("WebGLProgram.getParameters:",m.precision,"not supported, using",$,"instead."));let Z=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ne=Z!==void 0?Z.length:0,oe=0;H.morphAttributes.position!==void 0&&(oe=1),H.morphAttributes.normal!==void 0&&(oe=2),H.morphAttributes.color!==void 0&&(oe=3);let Se,q,ce,le;if(z){let xe=jn[z];Se=xe.vertexShader,q=xe.fragmentShader}else{Se=m.vertexShader,q=m.fragmentShader;let xe=o.getVertexShaderStage(m),Xe=o.getFragmentShaderStage(m);o.update(m,xe,Xe),ce=xe.id,le=Xe.id}let Le=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),We=F.isInstancedMesh===!0,Tt=F.isBatchedMesh===!0,Oe=!!m.map,ct=!!m.matcap,mt=!!I,Ke=mt&&I.isPMREMTexture===!0,Ft=!!m.aoMap,Mt=!!m.lightMap,xn=!!m.bumpMap&&m.wireframe===!1,gt=!!m.normalMap,Rn=!!m.displacementMap,Ot=!!m.emissiveMap,on=!!m.metalnessMap,yn=!!m.roughnessMap,vn=m.anisotropy>0,U=m.clearcoat>0,Mn=m.diffuseRoughness>0,_t=m.dispersion>0,xt=m.retroreflectivity>0,de=m.iridescence>0,Rt=m.sheen>0,Be=m.transmission>0,He=vn&&!!m.anisotropyMap,A=U&&!!m.clearcoatMap,M=U&&!!m.clearcoatNormalMap,G=U&&!!m.clearcoatRoughnessMap,ie=Mn&&!!m.diffuseRoughnessMap,ee=de&&!!m.iridescenceMap,he=de&&!!m.iridescenceThicknessMap,fe=Rt&&!!m.sheenColorMap,K=Rt&&!!m.sheenRoughnessMap,j=!!m.specularMap,ue=!!m.specularColorMap,Te=!!m.specularIntensityMap,C=Be&&!!m.transmissionMap,J=Be&&!!m.thicknessMap,se=!!m.gradientMap,ae=!!m.alphaMap,ge=m.alphaTest>0,_e=!!m.alphaHash,ke=!!m.extensions,re=Zn;m.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(re=n.toneMapping);let $e=Ke?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Ce={shaderID:z,shaderType:m.type,shaderName:m.name,vertexShader:Se,fragmentShader:q,defines:m.defines,customVertexShaderID:ce,customFragmentShaderID:le,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:$,batching:Tt,batchingColor:Tt&&F._colorsTexture!==null,instancing:We,instancingColor:We&&F.instanceColor!==null,instancingMorph:We&&F.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Oe,matcap:ct,envMap:mt,envMapMode:mt&&I.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?$e.length-1:null,envMapSize:Ke?$e[0].width:null,aoMap:Ft,lightMap:Mt,bumpMap:xn,normalMap:gt,displacementMap:Rn,emissiveMap:Ot,normalMapObjectSpace:gt&&m.normalMapType===rd,normalMapTangentSpace:gt&&m.normalMapType===tl,packedNormalMap:gt&&m.normalMapType===tl&&j_(m.normalMap.format),metalnessMap:on,roughnessMap:yn,anisotropy:vn,anisotropyMap:He,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:Mn,diffuseRoughnessMap:ie,dispersion:_t,retroreflection:xt,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:Rt,sheenColorMap:fe,sheenRoughnessMap:K,specularMap:j,specularColorMap:ue,specularIntensityMap:Te,transmission:Be,transmissionMap:C,thicknessMap:J,gradientMap:se,opaque:m.transparent===!1&&m.blending===Fs&&m.alphaToCoverage===!1,alphaMap:ae,alphaTest:ge,alphaHash:_e,combine:m.combine,mapUv:Oe&&g(m.map.channel),aoMapUv:Ft&&g(m.aoMap.channel),lightMapUv:Mt&&g(m.lightMap.channel),bumpMapUv:xn&&g(m.bumpMap.channel),normalMapUv:gt&&g(m.normalMap.channel),displacementMapUv:Rn&&g(m.displacementMap.channel),emissiveMapUv:Ot&&g(m.emissiveMap.channel),metalnessMapUv:on&&g(m.metalnessMap.channel),roughnessMapUv:yn&&g(m.roughnessMap.channel),anisotropyMapUv:He&&g(m.anisotropyMap.channel),clearcoatMapUv:A&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(m.sheenRoughnessMap.channel),specularMapUv:j&&g(m.specularMap.channel),specularColorMapUv:ue&&g(m.specularColorMap.channel),specularIntensityMapUv:Te&&g(m.specularIntensityMap.channel),transmissionMapUv:C&&g(m.transmissionMap.channel),thicknessMapUv:J&&g(m.thicknessMap.channel),alphaMapUv:ae&&g(m.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(gt||vn),vertexNormals:!!H.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(Oe||ae),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||H.attributes.normal===void 0&&gt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:oe,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:Oe&&m.map.isVideoTexture===!0&&et.getTransfer(m.map.colorSpace)===ot,decodeVideoTextureEmissive:Ot&&m.emissiveMap.isVideoTexture===!0&&et.getTransfer(m.emissiveMap.colorSpace)===ot,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===qn,flipSided:m.side===Qt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ke&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&m.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function v(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)y.push(P),y.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(f(y,m),p(y,m)),y.push(m.customProgramCacheKey),y.join()}function f(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function p(m,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function _(m){let y=d[m.type],P;if(y){let R=jn[y];P=vd.clone(R.uniforms)}else P=m.uniforms;return P}function T(m,y){let P=u.get(y);return P!==void 0?++P.usedTimes:(P=new J_(n,y,m,s),c.push(P),u.set(y,P)),P}function b(m){if(--m.usedTimes===0){let y=c.indexOf(m);c[y]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:v,getUniforms:_,acquireProgram:T,releaseProgram:b,releaseShaderCache:E,programs:c,dispose:w}}function ex(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function tx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function zd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Gd(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function o(d,g,x,v,f,p){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:g,material:x,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:f,group:p},n[e]=_):(_.id=d.id,_.object=d,_.geometry=g,_.material=x,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=f,_.group=p),e++,_}function l(d,g,x,v,f,p,_){_.reversedDepth===!0&&(f=-f);let T=o(d,g,x,v,f,p);x.transmission>0?i.push(T):x.transparent===!0?s.push(T):t.push(T)}function c(d,g,x,v,f,p){let _=o(d,g,x,v,f,p);x.transmission>0?i.unshift(_):x.transparent===!0?s.unshift(_):t.unshift(_)}function u(d,g){t.length>1&&t.sort(d||tx),i.length>1&&i.sort(g||zd),s.length>1&&s.sort(g||zd)}function h(){for(let d=e,g=n.length;d<g;d++){let x=n[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function nx(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Gd,n.set(i,[a])):s>=r.length?(a=new Gd,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ix(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ye};break;case"SpotLight":t={position:new B,direction:new B,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function sx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function ax(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ox(n){let e=new ix,t=sx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new lt,a=new lt;function o(c){let u=0,h=0,d=0,g=0,x=0,v=0,f=0,p=0,_=0,T=0,b=0,E=0,w=0,m=0,y=0,P=0;c.sort(ax);for(let F=0,k=c.length;F<k;F++){let N=c[F],H=N.color,Y=N.intensity,Q=N.distance,I=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Li?I=N.shadow.map.texture:I=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=H.r*Y,h+=H.g*Y,d+=H.b*Y;else if(N.isSunLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,Z=t.get(N);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[x]=Z,i.sunShadowMap[x]=I;let ne=$.getViewportCount();for(let oe=0;oe<ne;oe++)i.sunShadowMatrix[v+oe]=$.getMatrix(oe),i.sunShadowCascade[v+oe]=$._cascadeData[oe];v+=ne,x++}i.sun[g]=z,g++}else if(N.isDirectionalLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,Z=t.get(N);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,i.directionalShadow[f]=Z,i.directionalShadowMap[f]=I,i.directionalShadowMatrix[f]=N.shadow.matrix,E++}i.directional[f]=z,f++}else if(N.isSpotLight){let z=e.get(N);z.position.setFromMatrixPosition(N.matrixWorld),z.color.copy(H).multiplyScalar(Y),z.distance=Q,z.coneCos=Math.cos(N.angle),z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),z.decay=N.decay,i.spot[_]=z;let $=N.shadow;if(N.map&&(i.spotLightMap[y]=N.map,y++,$.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[_]=$.matrix,N.castShadow){let Z=t.get(N);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=I,m++}_++}else if(N.isRectAreaLight){let z=e.get(N);z.color.copy(H).multiplyScalar(Y),z.halfWidth.set(N.width*.5,0,0),z.halfHeight.set(0,N.height*.5,0),i.rectArea[T]=z,T++}else if(N.isPointLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),z.distance=N.distance,z.decay=N.decay,N.castShadow){let $=N.shadow,Z=t.get(N);Z.shadowIntensity=$.intensity,Z.shadowBias=$.bias,Z.shadowNormalBias=$.normalBias,Z.shadowRadius=$.radius,Z.shadowMapSize=$.mapSize,Z.shadowCameraNear=$.camera.near,Z.shadowCameraFar=$.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=I,i.pointShadowMatrix[p]=N.shadow.matrix,w++}i.point[p]=z,p++}else if(N.isHemisphereLight){let z=e.get(N);z.skyColor.copy(N.color).multiplyScalar(Y),z.groundColor.copy(N.groundColor).multiplyScalar(Y),i.hemi[b]=z,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let R=i.hash;(R.sunLength!==g||R.directionalLength!==f||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==T||R.hemiLength!==b||R.numSunShadows!==x||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==m||R.numSpotMaps!==y)&&(i.sun.length=g,i.directional.length=f,i.spot.length=_,i.rectArea.length=T,i.point.length=p,i.hemi.length=b,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+y-P,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=P,R.sunLength=g,R.directionalLength=f,R.pointLength=p,R.spotLength=_,R.rectAreaLength=T,R.hemiLength=b,R.numSunShadows=x,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=m,R.numSpotMaps=y,i.version=rx++)}function l(c,u){let h=0,d=0,g=0,x=0,v=0,f=0,p=u.matrixWorldInverse;for(let _=0,T=c.length;_<T;_++){let b=c[_];if(b.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),h++}else if(b.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),d++}else if(b.isSpotLight){let E=i.spot[x];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),x++}else if(b.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(b.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let E=i.point[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(p),g++}else if(b.isHemisphereLight){let E=i.hemi[f];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:i}}function Vd(n){let e=new ox(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Vd(n),e.set(s,[o])):r>=a.length?(o=new Vd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function fx(n,e,t){let i=new wi,s=new Pe,r=new Pe,a=new dt,o=new no,l=new io,c={},u=t.maxTextureSize,h={[Ii]:Qt,[Qt]:Ii,[qn]:qn},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:cx,fragmentShader:hx}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new En;x.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $t(x,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xi;let p=this.type;this.render=function(w,m,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;this.type===Fu&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xi);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Yi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=p!==this.type;N&&m.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(Y=>Y.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,Y=w.length;H<Y;H++){let Q=w[H],I=Q.shadow;if(I===void 0){ze("WebGLShadowMap:",Q,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);let z=I.getFrameExtents();s.multiply(z),r.copy(I.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/z.x),s.x=r.x*z.x,I.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/z.y),s.y=r.y*z.y,I.mapSize.y=r.y));let $=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=$,I.map===null||N===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Us){if(Q.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new mn(s.x,s.y,{format:Li,type:Bn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),I.map.texture.name=Q.name+".shadowMap",I.map.depthTexture=new li(s.x,s.y,_n),I.map.depthTexture.name=Q.name+".shadowMapDepth",I.map.depthTexture.format=$n,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=vt,I.map.depthTexture.magFilter=vt}else Q.isPointLight?(I.map=new $r(s.x),I.map.depthTexture=new Mr(s.x,On)):(I.map=new mn(s.x,s.y),I.map.depthTexture=new li(s.x,s.y,On)),I.map.depthTexture.name=Q.name+".shadowMap",I.map.depthTexture.format=$n,this.type===Xi?(I.map.depthTexture.compareFunction=$?Gc:zc,I.map.depthTexture.minFilter=Kt,I.map.depthTexture.magFilter=Kt):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=vt,I.map.depthTexture.magFilter=vt);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==s.x||I.map.height!==s.y)&&I.map.setSize(s.x,s.y);let Z=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();Q.isPointLight!==!0&&I.updateMatrices(Q,y);let ne=(I.camera.layers.mask&4294967294)!==0?I.camera.layers:y.layers;for(let oe=0;oe<Z;oe++){let Se=I.getCamera(oe);if(Q.isPointLight){let q=I.camera,ce=I.matrix,le=Q.distance||q.far;le!==q.far&&(q.far=le,q.updateProjectionMatrix()),Hr.setFromMatrixPosition(Q.matrixWorld),q.position.copy(Hr),eh.copy(q.position),eh.add(ux[oe]),q.up.copy(dx[oe]),q.lookAt(eh),q.updateMatrixWorld(),ce.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Hd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Hd,q.coordinateSystem,q.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,oe),n.clear();else{oe===0&&(n.setRenderTarget(I.map),n.clear());let q=I.getViewport(oe);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),k.viewport(a)}i=I.getFrustum(oe),b(m,y,Se,Q,ne,this.type)}I.isPointLightShadow!==!0&&this.type===Us&&_(I,y),I.needsUpdate=!1}p=this.type,f.needsUpdate=!1,n.setRenderTarget(P,R,F)};function _(w,m){let y=e.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new mn(s.x,s.y,{format:Li,type:Bn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(m,null,y,d,v,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(m,null,y,g,v,null)}function T(w,m,y,P){let R=null,F=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)R=F;else if(R=y.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let k=R.uuid,N=m.uuid,H=c[k];H===void 0&&(H={},c[k]=H);let Y=H[N];Y===void 0&&(Y=R.clone(),H[N]=Y,m.addEventListener("dispose",E)),R=Y}if(R.visible=m.visible,R.wireframe=m.wireframe,P===Us?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:h[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,y.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=n.properties.get(R);k.light=y}return R}function b(w,m,y,P,R,F){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===Us)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let H=e.update(w),Y=w.material;if(Array.isArray(Y)){let Q=H.groups;for(let I=0,z=Q.length;I<z;I++){let $=Q[I],Z=Y[$.materialIndex];if(Z&&Z.visible){let ne=T(w,Z,P,F);w.onBeforeShadow(n,w,m,y,H,ne,$),n.renderBufferDirect(y,null,H,ne,w,$),w.onAfterShadow(n,w,m,y,H,ne,$)}}}else if(Y.visible){let Q=T(w,Y,P,F);w.onBeforeShadow(n,w,m,y,H,Q,null),n.renderBufferDirect(y,null,H,Q,w,null),w.onAfterShadow(n,w,m,y,H,Q,null)}}let N=w.children;for(let H=0,Y=N.length;H<Y;H++)b(N[H],m,y,P,R,F)}function E(w){w.target.removeEventListener("dispose",E);for(let y in c){let P=c[y],R=w.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function px(n,e){function t(){let C=!1,J=new dt,se=null,ae=new dt(0,0,0,0);return{setMask:function(ge){se!==ge&&!C&&(n.colorMask(ge,ge,ge,ge),se=ge)},setLocked:function(ge){C=ge},setClear:function(ge,_e,ke,re,$e){$e===!0&&(ge*=re,_e*=re,ke*=re),J.set(ge,_e,ke,re),ae.equals(J)===!1&&(n.clearColor(ge,_e,ke,re),ae.copy(J))},reset:function(){C=!1,se=null,ae.set(-1,0,0,0)}}}function i(){let C=!1,J=!1,se=null,ae=null,ge=null;return{setReversed:function(_e){if(J!==_e){let ke=e.get("EXT_clip_control");_e?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),J=_e;let re=ge;ge=null,this.setClear(re)}},getReversed:function(){return J},setTest:function(_e){_e?ve(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(_e){se!==_e&&!C&&(n.depthMask(_e),se=_e)},setFunc:function(_e){if(J&&(_e=gd[_e]),ae!==_e){switch(_e){case za:n.depthFunc(n.NEVER);break;case Ga:n.depthFunc(n.ALWAYS);break;case Va:n.depthFunc(n.LESS);break;case bs:n.depthFunc(n.LEQUAL);break;case Ha:n.depthFunc(n.EQUAL);break;case Wa:n.depthFunc(n.GEQUAL);break;case $a:n.depthFunc(n.GREATER);break;case Xa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=_e}},setLocked:function(_e){C=_e},setClear:function(_e){ge!==_e&&(ge=_e,J&&(_e=1-_e),n.clearDepth(_e))},reset:function(){C=!1,se=null,ae=null,ge=null,J=!1}}}function s(){let C=!1,J=null,se=null,ae=null,ge=null,_e=null,ke=null,re=null,$e=null;return{setTest:function(Ce){C||(Ce?ve(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Ce){J!==Ce&&!C&&(n.stencilMask(Ce),J=Ce)},setFunc:function(Ce,xe,Xe){(se!==Ce||ae!==xe||ge!==Xe)&&(n.stencilFunc(Ce,xe,Xe),se=Ce,ae=xe,ge=Xe)},setOp:function(Ce,xe,Xe){(_e!==Ce||ke!==xe||re!==Xe)&&(n.stencilOp(Ce,xe,Xe),_e=Ce,ke=xe,re=Xe)},setLocked:function(Ce){C=Ce},setClear:function(Ce){$e!==Ce&&(n.clearStencil(Ce),$e=Ce)},reset:function(){C=!1,J=null,se=null,ae=null,ge=null,_e=null,ke=null,re=null,$e=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},h={},d={},g=new WeakMap,x=[],v=null,f=!1,p=null,_=null,T=null,b=null,E=null,w=null,m=null,y=new Ye(0,0,0),P=0,R=!1,F=null,k=null,N=null,H=null,Y=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,z=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec($)[1]),I=z>=1):$.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),I=z>=2);let Z=null,ne={},oe=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),q=new dt().fromArray(oe),ce=new dt().fromArray(Se);function le(C,J,se,ae){let ge=new Uint8Array(4),_e=n.createTexture();n.bindTexture(C,_e),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<se;ke++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(J,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(J+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return _e}let Le={};Le[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(bs),gt(!1),Rn(yc),ve(n.CULL_FACE),Mt(Yi);function ve(C){u[C]!==!0&&(n.enable(C),u[C]=!0)}function We(C){u[C]!==!1&&(n.disable(C),u[C]=!1)}function Tt(C,J){return C===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===J&&d[n.READ_FRAMEBUFFER]===J?!1:(n.bindFramebuffer(n.FRAMEBUFFER,J),d[n.DRAW_FRAMEBUFFER]=J,d[n.READ_FRAMEBUFFER]=J,!0):d[C]===J?!1:(n.bindFramebuffer(C,J),d[C]=J,!0)}function Oe(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),d[C]||null}function ct(C,J){let se=x,ae=!1;if(C){se=g.get(J),se===void 0&&(se=[],g.set(J,se));let ge=C.textures;if(se.length!==ge.length||se[0]!==n.COLOR_ATTACHMENT0){for(let _e=0,ke=ge.length;_e<ke;_e++)se[_e]=n.COLOR_ATTACHMENT0+_e;se.length=ge.length,ae=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,ae=!0);ae&&n.drawBuffers(se)}function mt(C){return v!==C?(n.useProgram(C),v=C,!0):!1}let Ke={[qi]:n.FUNC_ADD,[Bu]:n.FUNC_SUBTRACT,[ku]:n.FUNC_REVERSE_SUBTRACT};Ke[zu]=n.MIN,Ke[Gu]=n.MAX;let Ft={[Vu]:n.ZERO,[Hu]:n.ONE,[Wu]:n.SRC_COLOR,[bc]:n.SRC_ALPHA,[Ju]:n.SRC_ALPHA_SATURATE,[qu]:n.DST_COLOR,[Xu]:n.DST_ALPHA,[$u]:n.ONE_MINUS_SRC_COLOR,[wc]:n.ONE_MINUS_SRC_ALPHA,[Zu]:n.ONE_MINUS_DST_COLOR,[Yu]:n.ONE_MINUS_DST_ALPHA,[Ku]:n.CONSTANT_COLOR,[ju]:n.ONE_MINUS_CONSTANT_COLOR,[Qu]:n.CONSTANT_ALPHA,[ed]:n.ONE_MINUS_CONSTANT_ALPHA};function Mt(C,J,se,ae,ge,_e,ke,re,$e,Ce){if(C===Yi){f===!0&&(We(n.BLEND),f=!1);return}if(f===!1&&(ve(n.BLEND),f=!0),C!==Ou){if(C!==p||Ce!==R){if((_!==qi||E!==qi)&&(n.blendEquation(n.FUNC_ADD),_=qi,E=qi),Ce)switch(C){case Fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vc:n.blendFunc(n.ONE,n.ONE);break;case Mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Fe("WebGLState: Invalid blending: ",C);break}else switch(C){case Fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mc:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",C);break}T=null,b=null,w=null,m=null,y.set(0,0,0),P=0,p=C,R=Ce}return}ge=ge||J,_e=_e||se,ke=ke||ae,(J!==_||ge!==E)&&(n.blendEquationSeparate(Ke[J],Ke[ge]),_=J,E=ge),(se!==T||ae!==b||_e!==w||ke!==m)&&(n.blendFuncSeparate(Ft[se],Ft[ae],Ft[_e],Ft[ke]),T=se,b=ae,w=_e,m=ke),(re.equals(y)===!1||$e!==P)&&(n.blendColor(re.r,re.g,re.b,$e),y.copy(re),P=$e),p=C,R=!1}function xn(C,J){C.side===qn?We(n.CULL_FACE):ve(n.CULL_FACE);let se=C.side===Qt;J&&(se=!se),gt(se),C.blending===Fs&&C.transparent===!1?Mt(Yi):Mt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ae=C.stencilWrite;o.setTest(ae),ae&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),on(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function gt(C){F!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),F=C)}function Rn(C){C!==Nu?(ve(n.CULL_FACE),C!==k&&(C===yc?n.cullFace(n.BACK):C===Uu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),k=C}function Ot(C){C!==N&&(I&&n.lineWidth(C),N=C)}function on(C,J,se){C?(ve(n.POLYGON_OFFSET_FILL),(H!==J||Y!==se)&&(H=J,Y=se,a.getReversed()&&(J=-J,se=-se),n.polygonOffset(J,se))):We(n.POLYGON_OFFSET_FILL)}function yn(C){C?ve(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function vn(C){C===void 0&&(C=n.TEXTURE0+Q-1),Z!==C&&(n.activeTexture(C),Z=C)}function U(C,J,se){se===void 0&&(Z===null?se=n.TEXTURE0+Q-1:se=Z);let ae=ne[se];ae===void 0&&(ae={type:void 0,texture:void 0},ne[se]=ae),(ae.type!==C||ae.texture!==J)&&(Z!==se&&(n.activeTexture(se),Z=se),n.bindTexture(C,J||Le[C]),ae.type=C,ae.texture=J)}function Mn(){let C=ne[Z];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function _t(){try{n.compressedTexImage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function xt(){try{n.compressedTexImage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function de(){try{n.texSubImage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function Rt(){try{n.texSubImage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function Be(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function He(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function A(){try{n.texStorage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function M(){try{n.texStorage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function G(){try{n.texImage2D(...arguments)}catch(C){Fe("WebGLState:",C)}}function ie(){try{n.texImage3D(...arguments)}catch(C){Fe("WebGLState:",C)}}function ee(C){return h[C]!==void 0?h[C]:n.getParameter(C)}function he(C,J){h[C]!==J&&(n.pixelStorei(C,J),h[C]=J)}function fe(C){q.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),q.copy(C))}function K(C){ce.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),ce.copy(C))}function j(C,J){let se=c.get(J);se===void 0&&(se=new WeakMap,c.set(J,se));let ae=se.get(C);ae===void 0&&(ae=n.getUniformBlockIndex(J,C.name),n.uniformBlockBinding(J,ae,ae),se.set(C,ae))}function ue(C,J,se){let ge=c.get(J).get(C);l[ge]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,ge,se),l[ge]=se)}function Te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,ne={},d={},l={},g=new WeakMap,x=[],v=null,f=!1,p=null,_=null,T=null,b=null,E=null,w=null,m=null,y=new Ye(0,0,0),P=0,R=!1,F=null,k=null,N=null,H=null,Y=null,q.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:We,bindFramebuffer:Tt,getBoundFramebuffer:Oe,drawBuffers:ct,useProgram:mt,setBlending:Mt,setMaterial:xn,setFlipSided:gt,setCullFace:Rn,setLineWidth:Ot,setPolygonOffset:on,setScissorTest:yn,activeTexture:vn,bindTexture:U,unbindTexture:Mn,compressedTexImage2D:_t,compressedTexImage3D:xt,texImage2D:G,texImage3D:ie,pixelStorei:he,getParameter:ee,updateUBOMapping:j,uniformBlockBinding:ue,texStorage2D:A,texStorage3D:M,texSubImage2D:de,texSubImage3D:Rt,compressedTexSubImage2D:Be,compressedTexSubImage3D:He,scissor:fe,viewport:K,reset:Te}}function mx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,u=new WeakMap,h=new Set,d,g=new WeakMap,x=new Set,v=new FinalizationRegistry(A=>x.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,M){return f?new OffscreenCanvas(A,M):ur("canvas")}function _(A,M,G){let ie=1,ee=He(A);if((ee.width>G||ee.height>G)&&(ie=G/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let he=Math.floor(ie*ee.width),fe=Math.floor(ie*ee.height);d===void 0&&(d=p(he,fe));let K=M?p(he,fe):d;return K.width=he,K.height=fe,K.getContext("2d").drawImage(A,0,0,he,fe),ze("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+fe+")."),K}else return"data"in A&&ze("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function T(A){return A.type===_n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function b(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,M,G,ie,ee,he=!1){if(A!==null){if(n[A]!==void 0)return n[A];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8),G===n.UNSIGNED_SHORT&&fe&&(K=fe.R16_EXT),G===n.SHORT&&fe&&(K=fe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),M===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8),G===n.UNSIGNED_SHORT&&fe&&(K=fe.RG16_EXT),G===n.SHORT&&fe&&(K=fe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_SHORT&&fe&&(K=fe.RGB16_EXT),G===n.SHORT&&fe&&(K=fe.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),M===n.RGBA){let j=he?hr:et.getTransfer(ee);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=j===ot?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&fe&&(K=fe.RGBA16_EXT),G===n.SHORT&&fe&&(K=fe.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function m(A,M){let G;return A?M===null||M===On||M===Ji?G=n.DEPTH24_STENCIL8:M===_n?G=n.DEPTH32F_STENCIL8:M===Os&&(G=n.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===On||M===Ji?G=n.DEPTH_COMPONENT24:M===_n?G=n.DEPTH_COMPONENT32F:M===Os&&(G=n.DEPTH_COMPONENT16),G}function y(A,M){return T(A)===!0||A.isFramebufferTexture&&A.minFilter!==vt&&A.minFilter!==Kt?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function P(A){let M=new WeakRef(A);i.get(A).__ref=M,x.add(M),v.register(A,M,M)}function R(A){let M=i.get(A).__ref;M!==void 0&&(x.delete(M),v.unregister(M))}function F(A){N(A.target)}function k(A){H(A.target)}function N(A){A.removeEventListener("dispose",F),R(A),Q(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function H(A){A.removeEventListener("dispose",k),R(A),z(A)}function Y(){for(let A of x){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?H(M):N(M))}x.clear(),h.clear()}function Q(A){let M=i.get(A);if(M.__webglInit===void 0)return;let G=A.source,ie=g.get(G);if(ie){let ee=ie[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&I(A),Object.keys(ie).length===0&&g.delete(G)}i.remove(A)}function I(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let G=A.source,ie=g.get(G);delete ie[M.__cacheKey],a.memory.textures--}function z(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=A.depthTexture;if(G&&G.renderTarget===A&&N(G),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let he=0;he<M.__webglFramebuffer[ee].length;he++)n.deleteFramebuffer(M.__webglFramebuffer[ee][he]);else n.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[ee]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ie=A.textures;for(let ee=0,he=ie.length;ee<he;ee++){let fe=i.get(ie[ee]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(A)}let $=0;function Z(){$=0}function ne(){return $}function oe(A){$=A}function Se(){let A=$;return A>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,A}function q(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function ce(A,M){let G=i.get(A);if(A.isVideoTexture&&Rt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&G.__version!==A.version){let ie=A.image;if(ie===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(G,A,M);return}}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function le(A,M){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Mt(G,A,M);return}else A.isExternalTexture&&(G.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function Le(A,M){let G=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){Mt(G,A,M);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function ve(A,M){let G=i.get(A);if(A.version>0&&G.__version!==A.version){xn(G,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let We={[Ya]:n.REPEAT,[Hn]:n.CLAMP_TO_EDGE,[qa]:n.MIRRORED_REPEAT},Tt={[vt]:n.NEAREST,[_o]:n.NEAREST_MIPMAP_NEAREST,[Lc]:n.NEAREST_MIPMAP_LINEAR,[Kt]:n.LINEAR,[id]:n.LINEAR_MIPMAP_NEAREST,[Zi]:n.LINEAR_MIPMAP_LINEAR},Oe={[od]:n.NEVER,[Vc]:n.ALWAYS,[ld]:n.LESS,[zc]:n.LEQUAL,[cd]:n.EQUAL,[Gc]:n.GEQUAL,[hd]:n.GREATER,[ud]:n.NOTEQUAL};function ct(A,M){let G=M.magFilter,ie=M.minFilter;if(M.type===_n&&M.format!==$n&&M.format!==Jn&&e.has("OES_texture_float_linear")===!1&&((G!==vt||ie!==vt&&ie!==_o)&&Wn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=vt,ie=ie!==vt&&ie!==Kt&&M.mipmaps.length>0?_o:vt),n.texParameteri(A,n.TEXTURE_WRAP_S,We[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,We[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,We[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Tt[G]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Tt[ie]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Oe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===vt||M.minFilter!==Lc&&M.minFilter!==Zi||M.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function mt(A,M){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",F),P(M));let ie=M.source,ee=g.get(ie);ee===void 0&&(ee={},g.set(ie,ee));let he=q(M);if(he!==A.__cacheKey){ee[he]===void 0&&(ee[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ee[he].usedTimes++;let fe=ee[A.__cacheKey];fe!==void 0&&(ee[A.__cacheKey].usedTimes--,fe.usedTimes===0&&I(M)),A.__cacheKey=he,A.__webglTexture=ee[he].texture}return G}function Ke(A,M,G){return Math.floor(Math.floor(A/G)/M)}function Ft(A,M,G,ie){let he=A.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,ie,M.data);else{he.sort((Te,C)=>Te.start-C.start);let fe=0;for(let Te=1;Te<he.length;Te++){let C=he[fe],J=he[Te],se=C.start+C.count,ae=Ke(J.start,M.width,4),ge=Ke(C.start,M.width,4);J.start<=se+1&&ae===ge&&Ke(J.start+J.count-1,M.width,4)===ae?C.count=Math.max(C.count,J.start+J.count-C.start):(++fe,he[fe]=J)}he.length=fe+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),j=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Te=0,C=he.length;Te<C;Te++){let J=he[Te],se=Math.floor(J.start/4),ae=Math.ceil(J.count/4),ge=se%M.width,_e=Math.floor(se/M.width),ke=ae,re=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(n.TEXTURE_2D,0,ge,_e,ke,re,G,ie,M.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,j),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function Mt(A,M,G){let ie=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=n.TEXTURE_3D);let ee=mt(A,M),he=M.source;t.bindTexture(ie,A.__webglTexture,n.TEXTURE0+G);let fe=i.get(he);if(he.version!==fe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let re=et.getPrimaries(et.workingColorSpace),$e=M.colorSpace===hi?null:et.getPrimaries(M.colorSpace),Ce=M.colorSpace===hi||re===$e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let j=_(M.image,!1,s.maxTextureSize);j=Be(M,j);let ue=r.convert(M.format,M.colorSpace),Te=r.convert(M.type),C=w(M.internalFormat,ue,Te,M.normalized,M.colorSpace,M.isVideoTexture);ct(ie,M);let J,se=M.mipmaps,ae=M.isVideoTexture!==!0,ge=fe.__version===void 0||ee===!0,_e=he.dataReady,ke=y(M,j);if(M.isDepthTexture)C=m(M.format===Jn,M.type),ge&&(ae?t.texStorage2D(n.TEXTURE_2D,1,C,j.width,j.height):t.texImage2D(n.TEXTURE_2D,0,C,j.width,j.height,0,ue,Te,null));else if(M.isDataTexture)if(se.length>0){ae&&ge&&t.texStorage2D(n.TEXTURE_2D,ke,C,se[0].width,se[0].height);for(let re=0,$e=se.length;re<$e;re++)J=se[re],ae?_e&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,ue,Te,J.data):t.texImage2D(n.TEXTURE_2D,re,C,J.width,J.height,0,ue,Te,J.data);M.generateMipmaps=!1}else ae?(ge&&t.texStorage2D(n.TEXTURE_2D,ke,C,j.width,j.height),_e&&Ft(M,j,ue,Te)):t.texImage2D(n.TEXTURE_2D,0,C,j.width,j.height,0,ue,Te,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ae&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,C,se[0].width,se[0].height,j.depth);for(let re=0,$e=se.length;re<$e;re++)if(J=se[re],M.format!==kn)if(ue!==null)if(ae){if(_e)if(M.layerUpdates.size>0){let Ce=Kc(J.width,J.height,M.format,M.type);for(let xe of M.layerUpdates){let Xe=J.data.subarray(xe*Ce/J.data.BYTES_PER_ELEMENT,(xe+1)*Ce/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,xe,J.width,J.height,1,ue,Xe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,j.depth,ue,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,C,J.width,J.height,j.depth,0,J.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?_e&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,J.width,J.height,j.depth,ue,Te,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,C,J.width,J.height,j.depth,0,ue,Te,J.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ae&&ge&&t.texStorage2D(n.TEXTURE_2D,ke,C,se[0].width,se[0].height);for(let re=0,$e=se.length;re<$e;re++)J=se[re],M.format!==kn?ue!==null?ae?_e&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,ue,J.data):t.compressedTexImage2D(n.TEXTURE_2D,re,C,J.width,J.height,0,J.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?_e&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,J.width,J.height,ue,Te,J.data):t.texImage2D(n.TEXTURE_2D,re,C,J.width,J.height,0,ue,Te,J.data)}else if(M.isDataArrayTexture)if(ae){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ke,C,j.width,j.height,j.depth),_e)if(M.layerUpdates.size>0){let re=Kc(j.width,j.height,M.format,M.type);for(let $e of M.layerUpdates){let Ce=j.data.subarray($e*re/j.data.BYTES_PER_ELEMENT,($e+1)*re/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$e,j.width,j.height,1,ue,Te,Ce)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ue,Te,j.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,C,j.width,j.height,j.depth,0,ue,Te,j.data);else if(M.isData3DTexture)ae?(ge&&t.texStorage3D(n.TEXTURE_3D,ke,C,j.width,j.height,j.depth),_e&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ue,Te,j.data)):t.texImage3D(n.TEXTURE_3D,0,C,j.width,j.height,j.depth,0,ue,Te,j.data);else if(M.isFramebufferTexture){if(ge)if(ae)t.texStorage2D(n.TEXTURE_2D,ke,C,j.width,j.height);else{let re=j.width,$e=j.height;for(let Ce=0;Ce<ke;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,C,re,$e,0,ue,Te,null),re>>=1,$e>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let re=n.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==re){re.appendChild(j),h.add(M),re.onpaint=Xe=>{let Et=Xe.changedElements;for(let Cn of h)Et.includes(Cn.image)&&(Cn.needsUpdate=!0)},re.requestPaint();return}let $e;try{$e=re.getElementImageDefaultSize(j)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;re.requestPaint();return}let Ce=Math.ceil($e.width),xe=Math.ceil($e.height);if(Ce===0||xe===0)return;(ge||A.__width!==Ce||A.__height!==xe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ce,xe,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=Ce,A.__height=xe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,j,{width:Ce,height:xe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(ae&&ge){let re=He(se[0]);t.texStorage2D(n.TEXTURE_2D,ke,C,re.width,re.height)}for(let re=0,$e=se.length;re<$e;re++)J=se[re],ae?_e&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ue,Te,J):t.texImage2D(n.TEXTURE_2D,re,C,ue,Te,J);M.generateMipmaps=!1}else if(ae){if(ge){let re=He(j);t.texStorage2D(n.TEXTURE_2D,ke,C,re.width,re.height)}_e&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Te,j)}else t.texImage2D(n.TEXTURE_2D,0,C,ue,Te,j);T(M)&&M.mipmapsAutoUpdate===!0&&b(ie),fe.__version=he.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function xn(A,M,G){if(M.image.length!==6)return;let ie=mt(A,M),ee=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+G);let he=i.get(ee);if(ee.version!==he.__version||ie===!0){t.activeTexture(n.TEXTURE0+G);let fe=et.getPrimaries(et.workingColorSpace),K=M.colorSpace===hi?null:et.getPrimaries(M.colorSpace),j=M.colorSpace===hi||fe===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ue=M.isCompressedTexture||M.image[0].isCompressedTexture,Te=M.image[0]&&M.image[0].isDataTexture,C=[];for(let xe=0;xe<6;xe++)!ue&&!Te?C[xe]=_(M.image[xe],!0,s.maxCubemapSize):C[xe]=Te?M.image[xe].image:M.image[xe],C[xe]=Be(M,C[xe]);let J=C[0],se=r.convert(M.format,M.colorSpace),ae=r.convert(M.type),ge=w(M.internalFormat,se,ae,M.normalized,M.colorSpace),_e=M.isVideoTexture!==!0,ke=he.__version===void 0||ie===!0,re=ee.dataReady,$e=y(M,J);ct(n.TEXTURE_CUBE_MAP,M);let Ce;if(M.isDepthTexture){if(ge=m(M.format===Jn,M.type),ke)if(_e)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,J.width,J.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,J.width,J.height,0,se,ae,null)}else if(ue){_e&&ke&&t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,ge,J.width,J.height);for(let xe=0;xe<6;xe++){Ce=C[xe].mipmaps;for(let Xe=0;Xe<Ce.length;Xe++){let Et=Ce[Xe];M.format!==kn?se!==null?_e?re&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,0,0,Et.width,Et.height,se,Et.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,ge,Et.width,Et.height,0,Et.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,0,0,Et.width,Et.height,se,ae,Et.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe,ge,Et.width,Et.height,0,se,ae,Et.data)}}}else{if(Ce=M.mipmaps,_e&&ke){Ce.length>0&&$e++;let xe=He(C[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,$e,ge,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Te){_e?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,C[xe].width,C[xe].height,se,ae,C[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,C[xe].width,C[xe].height,0,se,ae,C[xe].data);for(let Xe=0;Xe<Ce.length;Xe++){let Cn=Ce[Xe].image[xe].image;_e?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,0,0,Cn.width,Cn.height,se,ae,Cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,ge,Cn.width,Cn.height,0,se,ae,Cn.data)}}else{_e?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,se,ae,C[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,se,ae,C[xe]);for(let Xe=0;Xe<Ce.length;Xe++){let Et=Ce[Xe];_e?re&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,0,0,se,ae,Et.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Xe+1,ge,se,ae,Et.image[xe])}}}T(M)&&M.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),he.__version=ee.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function gt(A,M,G,ie,ee,he){let fe=r.convert(G.format,G.colorSpace),K=r.convert(G.type),j=w(G.internalFormat,fe,K,G.normalized,G.colorSpace),ue=i.get(M),Te=i.get(G);if(Te.__renderTarget=M,!ue.__hasExternalTextures){let C=Math.max(1,M.width>>he),J=Math.max(1,M.height>>he);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,j,C,J,M.depth,0,fe,K,null):t.texImage2D(ee,he,j,C,J,0,fe,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),de(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,Te.__webglTexture,0,xt(M)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,Te.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Rn(A,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let ie=M.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,he=m(M.stencilBuffer,ee),fe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(M),he,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(M),he,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,he,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,A)}else{let ie=M.textures;for(let ee=0;ee<ie.length;ee++){let he=ie[ee],fe=r.convert(he.format,he.colorSpace),K=r.convert(he.type),j=w(he.internalFormat,fe,K,he.normalized,he.colorSpace);de(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(M),j,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(M),j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(A,M,G){let ie=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(M.depthTexture);ee.__renderTarget=M;let he=ie?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),ie?ve(M.depthTexture,0):ce(M.depthTexture,0);let fe=ee.__webglTexture,K=xt(M),j=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ue=M.depthTexture.format===Jn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===$n)de(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,fe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,fe,0);else if(M.depthTexture.format===Jn)de(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,j,fe,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,ue,j,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function on(A){let M=i.get(A),G=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let ie=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=ie}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let ie=0;ie<6;ie++)Ot(M.__webglFramebuffer[ie],A,ie);else A.texture.mipmaps.length>0?Ot(M.__webglFramebuffer[0],A,0):Ot(M.__webglFramebuffer,A,0);else if(G){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=n.createRenderbuffer(),Rn(M.__webglDepthbuffer[ie],A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Rn(M.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yn(A,M,G){let ie=i.get(A);M!==void 0&&gt(ie.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&on(A)}function vn(A){let M=A.texture,G=i.get(A),ie=i.get(M);A.addEventListener("dispose",k),P(A);let ee=A.textures,he=A.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=M.version,a.memory.textures++),he){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let j=0;j<M.mipmaps.length;j++)G.__webglFramebuffer[K][j]=n.createFramebuffer()}else G.__webglFramebuffer[K]=n.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)G.__webglFramebuffer[K]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(fe)for(let K=0,j=ee.length;K<j;K++){let ue=i.get(ee[K]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&de(A)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<ee.length;K++){let j=ee[K];G.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let ue=r.convert(j.format,j.colorSpace),Te=r.convert(j.type),C=w(j.internalFormat,ue,Te,j.normalized,j.colorSpace,A.isXRRenderTarget===!0),J=xt(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,C,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,G.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Rn(G.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),ct(n.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)gt(G.__webglFramebuffer[K][j],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else gt(G.__webglFramebuffer[K],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(M)?b(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let K=0,j=ee.length;K<j;K++){let ue=ee[K],Te=i.get(ue),C=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(C,Te.__webglTexture),ct(C,ue),gt(G.__webglFramebuffer,A,ue,n.COLOR_ATTACHMENT0+K,C,0),T(ue)&&b(C)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(K=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),ct(K,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)gt(G.__webglFramebuffer[j],A,M,n.COLOR_ATTACHMENT0,K,j);else gt(G.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,K,0);T(M)?b(K):M.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&on(A)}function U(A){let M=A.textures;for(let G=0,ie=M.length;G<ie;G++){let ee=M[G];if(T(ee)&&ee.mipmapsAutoUpdate===!0){let he=E(A),fe=i.get(ee).__webglTexture;t.bindTexture(he,fe),b(he),t.unbindTexture()}}}let Mn=[];function _t(A){if(A.samples>0){if(de(A)===!1){let M=A.textures,G=A.width,ie=A.height,ee=n.COLOR_BUFFER_BIT,he=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(A),K=M.length>1;if(K)for(let ue=0;ue<M.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<M.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Te=i.get(M[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Te,0)}n.blitFramebuffer(0,0,G,ie,0,0,G,ie,ee,n.NEAREST),l===!0&&(Mn.length=0,Mn.push(n.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Mn.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let ue=0;ue<M.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Te=i.get(M[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,Te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function xt(A){return Math.min(s.maxSamples,A.samples)}function de(A){let M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Rt(A){let M=a.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function Be(A,M){let G=A.colorSpace,ie=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==cr&&G!==hi&&(et.getTransfer(G)===ot?(ie!==kn||ee!==rn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",G)),M}function He(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Se,this.resetTextureUnits=Z,this.getTextureUnits=ne,this.setTextureUnits=oe,this.setTexture2D=ce,this.setTexture2DArray=le,this.setTexture3D=Le,this.setTextureCube=ve,this.rebindTextures=yn,this.setupRenderTarget=vn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=on,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=de,this.dispose=Y}function gx(n,e){function t(i,s=hi){let r,a=et.getTransfer(s);if(i===rn)return n.UNSIGNED_BYTE;if(i===yo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Oc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nc)return n.BYTE;if(i===Uc)return n.SHORT;if(i===Os)return n.UNSIGNED_SHORT;if(i===xo)return n.INT;if(i===On)return n.UNSIGNED_INT;if(i===_n)return n.FLOAT;if(i===Bn)return n.HALF_FLOAT;if(i===Bc)return n.ALPHA;if(i===kc)return n.RGB;if(i===kn)return n.RGBA;if(i===$n)return n.DEPTH_COMPONENT;if(i===Jn)return n.DEPTH_STENCIL;if(i===Mo)return n.RED;if(i===So)return n.RED_INTEGER;if(i===Li)return n.RG;if(i===bo)return n.RG_INTEGER;if(i===wo)return n.RGBA_INTEGER;if(i===Fr||i===Or||i===Br||i===kr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===To||i===Eo||i===Ao||i===Ro)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===To)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Co||i===Po||i===Io||i===Do||i===Lo||i===zr||i===No)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Co||i===Po)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Io)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Do)return r.COMPRESSED_R11_EAC;if(i===Lo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===zr)return r.COMPRESSED_RG11_EAC;if(i===No)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Uo||i===Fo||i===Oo||i===Bo||i===ko||i===zo||i===Go||i===Vo||i===Ho||i===Wo||i===$o||i===Xo||i===Yo||i===qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Uo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ko)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Go)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ho)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$o)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Yo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zo||i===Jo||i===Ko)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Zo)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jo||i===Qo||i===Gr||i===el)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ji?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function vx(n,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function i(f,p){p.color.getRGB(f.fogColor.value,qc(n)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,_,T,b){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(f,p):p.isMeshLambertMaterial?(r(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(f,p),h(f,p)):p.isMeshPhongMaterial?(r(f,p),u(f,p),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(f,p),d(f,p),p.isMeshPhysicalMaterial&&g(f,p,b)):p.isMeshMatcapMaterial?(r(f,p),x(f,p)):p.isMeshDepthMaterial?r(f,p):p.isMeshDistanceMaterial?(r(f,p),v(f,p)):p.isMeshNormalMaterial?r(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,_,T):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Qt&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Qt&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let _=e.get(p),T=_.envMap,b=_.envMapRotation;T&&(f.envMap.value=T,f.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(ef),f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,_,T){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*_,f.scale.value=T*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function h(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function g(f,p,_){f.ior.value=p.ior,p.diffuseRoughness>0&&(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qt&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.retroreflectivity>0&&(f.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=_.texture,f.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,p){p.matcap&&(f.matcap.value=p.matcap)}function v(f,p){let _=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(_.matrixWorld),f.nearDistance.value=_.shadow.camera.near,f.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mx(n,e,t,i){let s={},r={};function a(_,T){let b=T.program;i.uniformBlockBinding(_,b,s[_.id])}function o(_,T){let b=s[_.id];b===void 0&&(x(_),b=l(_),s[_.id]=b,_.addEventListener("dispose",f));let E=T.program;i.updateUBOMapping(_,E);let w=e.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let T=n.createBuffer(),b=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(_){let T=s[_.id],b=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let w=0,m=b.length;w<m;w++){let y=b[w];if(Array.isArray(y))for(let P=0,R=y.length;P<R;P++)u(y[P],w,P,E);else u(y,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,T,b,E){if(d(_,T,b,E)===!0){let w=_.__offset,m=_.value;if(Array.isArray(m)){let y=0;for(let P=0;P<m.length;P++){let R=m[P],F=v(R,!0);h(R,_.__data,y),y+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function h(_,T,b){typeof _=="number"||typeof _=="boolean"?T[b]=_:_.isMatrix3?(T[b]=_.elements[0],T[b+1]=_.elements[1],T[b+2]=_.elements[2],T[b+3]=0,T[b+4]=_.elements[3],T[b+5]=_.elements[4],T[b+6]=_.elements[5],T[b+7]=0,T[b+8]=_.elements[6],T[b+9]=_.elements[7],T[b+10]=_.elements[8],T[b+11]=0):ArrayBuffer.isView(_)?T.set(_.subarray(0,T.length-b),b):_.toArray(T,b)}function d(_,T,b,E){let w=_.value,m=T+"_"+b;if(Array.isArray(w)){E[m]===void 0&&(E[m]=[]);let y=E[m],P=!1;for(let R=0;R<w.length;R++)g(w[R],y,R)===!0&&(P=!0);return P}return g(w,E,m)}function g(_,T,b){if(T[b]===void 0)return typeof _=="number"||typeof _=="boolean"?T[b]=_:ArrayBuffer.isView(_)?T[b]=_.slice():T[b]=_.clone(),!0;{let E=T[b];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return T[b]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function x(_){let T=_.uniforms,b=0,E=16;for(let m=0,y=T.length;m<y;m++){let P=Array.isArray(T[m])?T[m]:[T[m]];for(let R=0,F=P.length;R<F;R++){let k=P[R],N=Array.isArray(k.value)?k.value:[k.value],H=Array.isArray(T[m])||Array.isArray(k.value),Y=b;for(let I=0,z=N.length;I<z;I++){let $=N[I],Z=v($,H),ne=b%E,oe=ne%Z.boundary,Se=ne+oe;b+=oe,Se!==0&&E-Se<Z.storage&&(b+=E-Se),I===0&&(Y=b),b+=Z.storage}let Q=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Q((b-Y)/Float32Array.BYTES_PER_ELEMENT),k.__offset=Y}}let w=b%E;return w>0&&(b+=E-w),_.__size=b,_.__cache={},this}function v(_,T){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=16,b.storage=48):_.isMatrix4?(b.boundary=16,b.storage=64):_.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(b.boundary=16,b.storage=_.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",_),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function f(_){let T=_.target;T.removeEventListener("dispose",f),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}function bx(){return Kn===null&&(Kn=new xr(Sx,16,16,Li,Bn),Kn.name="DFG_LUT",Kn.minFilter=Kt,Kn.magFilter=Kt,Kn.wrapS=Hn,Kn.wrapT=Hn,Kn.generateMipmaps=!1,Kn.needsUpdate=!0),Kn}var O0,B0,k0,z0,G0,V0,H0,W0,$0,X0,Y0,q0,Z0,J0,K0,j0,Q0,ep,tp,np,ip,sp,rp,ap,op,lp,cp,hp,up,dp,fp,pp,mp,gp,_p,xp,yp,vp,Mp,Sp,bp,wp,Tp,Ep,Ap,Rp,Cp,Pp,Ip,Dp,Lp,Np,Up,Fp,Op,Bp,kp,zp,Gp,Vp,Hp,Wp,$p,Xp,Yp,qp,Zp,Jp,Kp,jp,Qp,em,tm,nm,im,sm,rm,am,om,lm,cm,hm,um,dm,fm,pm,mm,gm,_m,xm,ym,vm,Mm,Sm,bm,wm,Tm,Em,Am,Rm,Cm,Pm,Im,Dm,Lm,Nm,Um,Fm,Om,Bm,km,zm,Gm,Vm,Hm,Wm,$m,Xm,Ym,qm,Zm,Jm,Km,jm,Qm,eg,tg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,qe,$r,sl,gg,Td,_g,th,ye,jn,nl,yg,$d,Ed,Tg,Eg,Xd,Yd,Ag,Rg,Cg,al,zg,qd,Zd,Jd,Kd,jd,Qd,Ad,Rd,Cd,Pd,Id,nh,ih,sh,Qc,ks,C_,P_,Nd,N_,il,z_,V_,W_,X_,q_,K_,ah,oh,rx,cx,hx,ux,dx,Hd,Hr,eh,_x,xx,lh,ch,yx,ef,Sx,Kn,ol,hh=Qi(()=>{jc();jc();O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,k0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,W0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,X0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,J0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,K0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ap=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,op=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ap=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Rp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Np=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Up=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Mm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Im=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Om=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Hm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$m=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Zm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Km=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ng=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ig=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,og=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ug=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:O0,alphahash_pars_fragment:B0,alphamap_fragment:k0,alphamap_pars_fragment:z0,alphatest_fragment:G0,alphatest_pars_fragment:V0,aomap_fragment:H0,aomap_pars_fragment:W0,batching_pars_vertex:$0,batching_vertex:X0,begin_vertex:Y0,beginnormal_vertex:q0,bsdfs:Z0,iridescence_fragment:J0,bumpmap_pars_fragment:K0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:Q0,clipping_planes_pars_vertex:ep,clipping_planes_vertex:tp,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:sp,color_vertex:rp,common:ap,defaultnormal_vertex:op,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:hp,emissivemap_pars_fragment:up,colorspace_fragment:dp,colorspace_pars_fragment:fp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Rp,envmap_vertex:xp,fog_vertex:yp,fog_pars_vertex:vp,fog_fragment:Mp,fog_pars_fragment:Sp,gradientmap_pars_fragment:bp,lightmap_pars_fragment:wp,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Ep,lights_pars_begin:Ap,lights_toon_fragment:Cp,lights_toon_pars_fragment:Pp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Dp,lights_physical_fragment:Lp,lights_physical_pars_fragment:Np,lights_fragment_begin:Up,lights_fragment_maps:Fp,lights_fragment_end:Op,lightprobes_pars_fragment:Bp,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Vp,map_fragment:Hp,map_pars_fragment:Wp,map_particle_fragment:$p,map_particle_pars_fragment:Xp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:qp,morphinstance_vertex:Zp,morphcolor_vertex:Jp,morphnormal_vertex:Kp,morphtarget_pars_vertex:jp,morphtarget_vertex:Qp,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:hm,packing:um,premultiplied_alpha_fragment:dm,project_vertex:fm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:ym,shadowmap_vertex:vm,shadowmask_pars_fragment:Mm,skinbase_vertex:Sm,skinning_pars_vertex:bm,skinning_vertex:wm,skinnormal_vertex:Tm,specularmap_fragment:Em,specularmap_pars_fragment:Am,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Pm,transmission_pars_fragment:Im,uv_pars_fragment:Dm,uv_pars_vertex:Lm,uv_vertex:Nm,worldpos_vertex:Um,background_vert:Fm,background_frag:Om,backgroundCube_vert:Bm,backgroundCube_frag:km,cube_vert:zm,cube_frag:Gm,depth_vert:Vm,depth_frag:Hm,distance_vert:Wm,distance_frag:$m,equirect_vert:Xm,equirect_frag:Ym,linedashed_vert:qm,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:Km,meshlambert_vert:jm,meshlambert_frag:Qm,meshmatcap_vert:eg,meshmatcap_frag:tg,meshnormal_vert:ng,meshnormal_frag:ig,meshphong_vert:sg,meshphong_frag:rg,meshphysical_vert:ag,meshphysical_frag:og,meshtoon_vert:lg,meshtoon_frag:cg,points_vert:hg,points_frag:ug,shadow_vert:dg,shadow_frag:fg,sprite_vert:pg,sprite_frag:mg},$r=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ti(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:Ki(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:Yi});r.uniforms.tEquirect.value=t;let a=new $t(s,r),o=t.minFilter;return t.minFilter===Zi&&(t.minFilter=Kt),new Ls(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},sl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new $t(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ci||e.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=wd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};gg=256,Td=256,_g=512,th=class{constructor(e){this._cubeMapGenerator=new sl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Vr(6/r),16),gg),o=Math.min(2*a,Td),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=rl(a,!1,!1),i.texture.minFilter=Kt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=xg());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ci||e.mapping===Di?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Vr(s),Td),_g);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};ye={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},jn={basic:{uniforms:Xt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Xt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Xt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Xt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Xt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ye(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Xt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Xt([ye.points,ye.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Xt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Xt([ye.common,ye.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Xt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Xt([ye.sprite,ye.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Xt([ye.common,ye.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Xt([ye.lights,ye.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};jn.physical={uniforms:Xt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};nl={r:0,b:0,g:0},yg=new lt,$d=new Ve;$d.set(-1,0,0,0,1,0,0,0,1);Ed=256,Tg=3,Eg=20,Xd=256,Yd=16,Ag=3,Rg=new B,Cg=new Ye,al=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Rg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Cg));let f=new Ls(i,s,u);return f.position.copy(o),f.update(l,e),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=g,l.autoClearStencil=x,e.background=v,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ed,Vr(e))}_fromTexture(e,t){e.mapping===ci||e.mapping===Di?this._setSize(e.image.length===0?Ed:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=rl(e,!1,!1),i=Math.log2(e)-Tg;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pg(),this._integrationMaterial=Ig());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Yd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Ag)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Xd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dg());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};zg={[Ec]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Rc]:"CINEON_TONE_MAPPING",[Lr]:"ACES_FILMIC_TONE_MAPPING",[Pc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};qd=new nn,Zd=new li(1,1),Jd=new Mr(1),Kd=new dr,jd=new ja,Qd=new vr,Ad=[],Rd=[],Cd=new Float32Array(16),Pd=new Float32Array(9),Id=new Float32Array(4);nh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=o_(t.type)}},ih=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=A_(t.type)}},sh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Qc=/(\w+)(\])?(\[|\.)?/g;ks=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);R_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};C_=37297,P_=0;Nd=new Ve;N_={[Ec]:"Linear",[Ac]:"Reinhard",[Rc]:"Cineon",[Lr]:"ACESFilmic",[Pc]:"AgX",[Ic]:"Neutral",[Cc]:"Custom"};il=new B;z_=/^[ \t]*#include +<([\w\d./]+)>/gm;V_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;W_={[Xi]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};X_={[Di]:"ENVMAP_MODE_REFRACTION"};q_={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[td]:"ENVMAP_BLENDING_MIX",[nd]:"ENVMAP_BLENDING_ADD"};K_=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new oh(e),t.set(e,i)),i}},oh=class{constructor(e){this.id=K_++,this.code=e,this.usedTimes=0}};rx=0;cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ux=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],dx=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Hd=new lt,Hr=new B,eh=new B;_x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,lh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Yn({vertexShader:_x,fragmentShader:xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new $i(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends Fn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,g=null,x=null,v=typeof XRWebGLBinding<"u",f=new lh,p={},_=t.getContextAttributes(),T=null,b=null,E=[],w=[],m=new Pe,y=null,P=null,R=new Zt;R.viewport=new dt;let F=new Zt;F.viewport=new dt;let k=[R,F],N=new go,H=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ce=E[q];return ce===void 0&&(ce=new Cs,E[q]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(q){let ce=E[q];return ce===void 0&&(ce=new Cs,E[q]=ce),ce.getGripSpace()},this.getHand=function(q){let ce=E[q];return ce===void 0&&(ce=new Cs,E[q]=ce),ce.getHandSpace()};function Q(q){let ce=w.indexOf(q.inputSource);if(ce===-1)return;let le=E[ce];le!==void 0&&(le.update(q.inputSource,q.frame,c||a),le.dispatchEvent({type:q.type,data:q.inputSource}))}function I(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",z);for(let q=0;q<E.length;q++){let ce=w[q];ce!==null&&(w[q]=null,E[q].disconnect(ce))}H=null,Y=null,f.reset();for(let q in p)delete p[q];if(e.setRenderTarget(T),g=null,d=null,h=null,s=null,b=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),P!==null){let q=P.camera;q.fov=P.fov,q.zoom=P.zoom,q.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",I),s.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Le=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=_.stencil?Jn:$n,Le=_.stencil?Ji:On);let We={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(We),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new mn(d.textureWidth,d.textureHeight,{format:kn,type:rn,depthTexture:new li(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),b=new mn(g.framebufferWidth,g.framebufferHeight,{format:kn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Se.setContext(s),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function z(q){for(let ce=0;ce<q.removed.length;ce++){let le=q.removed[ce],Le=w.indexOf(le);Le>=0&&(w[Le]=null,E[Le].disconnect(le))}for(let ce=0;ce<q.added.length;ce++){let le=q.added[ce],Le=w.indexOf(le);if(Le===-1){for(let We=0;We<E.length;We++)if(We>=w.length){w.push(le),Le=We;break}else if(w[We]===null){w[We]=le,Le=We;break}if(Le===-1)break}let ve=E[Le];ve&&ve.connect(le)}}function $(q,ce){ce===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ce.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ce=q.near,le=q.far;f.texture!==null&&(f.depthNear>0&&(ce=f.depthNear),f.depthFar>0&&(le=f.depthFar)),N.near=F.near=R.near=ce,N.far=F.far=R.far=le,(H!==N.near||Y!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),H=N.near,Y=N.far),N.layers.mask=q.layers.mask|6,R.layers.mask=N.layers.mask&-5,F.layers.mask=N.layers.mask&-3;let Le=q.parent,ve=N.cameras;$(N,Le);for(let We=0;We<ve.length;We++)$(ve[We],Le);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&q.isPerspectiveCamera&&(P={camera:q,fov:q.fov,zoom:q.zoom}),Z(q,N,Le)};function Z(q,ce,le){le===null?q.matrix.copy(ce.matrixWorld):(q.matrix.copy(le.matrixWorld),q.matrix.invert(),q.matrix.multiply(ce.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ce.projectionMatrix),q.projectionMatrixInverse.copy(ce.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Es*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&g===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=q)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function(q){return p[q]};let ne=null;function oe(q,ce){if(u=ce.getViewerPose(c||a),x=ce,u!==null){let le=u.views;g!==null&&(e.setRenderTargetFramebuffer(b,g.framebuffer),e.setRenderTarget(b));let Le=!1;le.length!==N.cameras.length&&(N.cameras.length=0,Le=!0);for(let Oe=0;Oe<le.length;Oe++){let ct=le[Oe],mt=null;if(g!==null)mt=g.getViewport(ct);else{let Ft=h.getViewSubImage(d,ct);mt=Ft.viewport,Oe===0&&(e.setRenderTargetTextures(b,Ft.colorTexture,Ft.depthStencilTexture),e.setRenderTarget(b))}let Ke=k[Oe];Ke===void 0&&(Ke=new Zt,Ke.layers.enable(Oe),Ke.viewport=new dt,k[Oe]=Ke),Ke.matrix.fromArray(ct.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(ct.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(mt.x,mt.y,mt.width,mt.height),Oe===0&&(N.matrix.copy(Ke.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Le===!0&&N.cameras.push(Ke)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let Oe=h.getDepthInformation(le[0]);Oe&&Oe.isValid&&Oe.texture&&f.init(Oe,s.renderState)}if(ve&&ve.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let Oe=0;Oe<le.length;Oe++){let ct=le[Oe].camera;if(ct){let mt=p[ct];mt||(mt=new Sr,p[ct]=mt);let Ke=h.getCameraImage(ct);mt.sourceTexture=Ke}}}}for(let le=0;le<E.length;le++){let Le=w[le],ve=E[le];Le!==null&&ve!==void 0&&ve.update(Le,ce,c||a)}ne&&ne(q,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),x=null}let Se=new Wd;Se.setAnimationLoop(oe),this.setAnimationLoop=function(q){ne=q},this.dispose=function(){}}},yx=new lt,ef=new Ve;ef.set(-1,0,0,0,1,0,0,0,1);Sx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Kn=null;ol=class{constructor(e={}){let{canvas:t=fd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:g=rn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let v=g,f=new Set([wo,bo,So]),p=new Set([rn,On,Os,Ji,yo,vo]),_=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,m=[],y=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,k=null,N=null,H=null,Y=null;this._outputColorSpace=fn;let Q=0,I=0,z=null,$=-1,Z=null,ne=new dt,oe=new dt,Se=null,q=new Ye(0),ce=0,le=t.width,Le=t.height,ve=1,We=null,Tt=null,Oe=new dt(0,0,le,Le),ct=new dt(0,0,le,Le),mt=!1,Ke=new wi,Ft=new Qa,Mt=!1,xn=!1,gt=new lt,Rn=new B,Ot=new dt,on={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yn=!1;function vn(){return z===null?ve:1}let U=i;function Mn(S,D){return t.getContext(S,D)}let _t,xt,de,Rt,Be,He,A,M,G,ie,ee,he,fe,K,j,ue,Te,C,J,se,ae,ge,_e;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",xe,!1),U===null){let D="webgl2";if(U=Mn(D,S),U===null)throw Mn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ke()}catch(S){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Fe("WebGLRenderer: "+S.message),S}function ke(){_t=new Ng(U),_t.init(),ae=new gx(U,_t),xt=new bg(U,_t,e,ae),de=new px(U,_t),xt.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),N=U.createFramebuffer(),H=U.createFramebuffer(),Y=U.createFramebuffer(),Rt=new Og(U),Be=new ex,He=new mx(U,_t,de,Be,xt,ae,Rt),A=new Lg(R),M=new F0(U),ge=new Mg(U,M),G=new Ug(U,M,Rt,ge),ie=new kg(U,G,M,ge,Rt),C=new Bg(U,xt,He),j=new wg(Be),ee=new Q_(R,A,_t,xt,ge,j),he=new vx(R,Be),fe=new nx,K=new lx(_t),Te=new vg(R,A,de,ie,x,l),ue=new fx(R,ie,xt),_e=new Mx(U,Rt,xt,de),J=new Sg(U,_t,Rt),se=new Fg(U,_t,Rt),Rt.programs=ee.programs,R.capabilities=xt,R.extensions=_t,R.properties=Be,R.renderLists=fe,R.shadowMap=ue,R.state=de,R.info=Rt}v!==rn&&(P=new Gg(v,t.width,t.height,o,s,r));let re=new ch(R,U);this.xr=re,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=_t.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=_t.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(S){S===void 0||S===ve||(ve=S,this.setSize(le,Le,!1))},this.getSize=function(S){return S.set(le,Le)},this.setSize=function(S,D,X=!0){if(re.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}le=S,Le=D,t.width=Math.floor(S*ve),t.height=Math.floor(D*ve),X===!0&&(t.style.width=S+"px",t.style.height=D+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(le*ve,Le*ve).floor()},this.setDrawingBufferSize=function(S,D,X){le=S,Le=D,ve=X,t.width=Math.floor(S*X),t.height=Math.floor(D*X),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(v===rn){Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ne)},this.getViewport=function(S){return S.copy(Oe)},this.setViewport=function(S,D,X,V){S.isVector4?Oe.set(S.x,S.y,S.z,S.w):Oe.set(S,D,X,V),de.viewport(ne.copy(Oe).multiplyScalar(vn()).round())},this.getScissor=function(S){return S.copy(ct)},this.setScissor=function(S,D,X,V){S.isVector4?ct.set(S.x,S.y,S.z,S.w):ct.set(S,D,X,V),de.scissor(oe.copy(ct).multiplyScalar(vn()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(S){de.setScissorTest(mt=S)},this.setOpaqueSort=function(S){We=S},this.setTransparentSort=function(S){Tt=S},this.getClearColor=function(S){return S.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,X=!0){let V=0;if(S){let W=!1;if(z!==null){let pe=z.texture.format;W=f.has(pe)}if(W){let pe=z.texture.type,Ee=p.has(pe),me=Te.getClearColor(),Me=Te.getClearAlpha(),De=me.r,Ge=me.g,je=me.b;Ee?(_[0]=De,_[1]=Ge,_[2]=je,_[3]=Me,U.clearBufferuiv(U.COLOR,0,_)):(T[0]=De,T[1]=Ge,T[2]=je,T[3]=Me,U.clearBufferiv(U.COLOR,0,T))}else V|=U.COLOR_BUFFER_BIT}D&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),k=S},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),P!==null&&P.dispose(),Te.dispose(),fe.dispose(),K.dispose(),He.dispose(),Be.dispose(),A.dispose(),ie.dispose(),G.dispose(),ge.dispose(),_e.dispose(),ee.dispose(),re.dispose(),re.removeEventListener("sessionstart",bh),re.removeEventListener("sessionend",wh),Ni.stop()};function $e(S){S.preventDefault(),Wc("WebGLRenderer: Context Lost."),F=!0}function Ce(){Wc("WebGLRenderer: Context Restored."),F=!1;let S=Rt.autoReset,D=ue.enabled,X=ue.autoUpdate,V=ue.needsUpdate,W=ue.type;ke(),Rt.autoReset=S,ue.enabled=D,ue.autoUpdate=X,ue.needsUpdate=V,ue.type=W}function xe(S){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Xe(S){let D=S.target;D.removeEventListener("dispose",Xe),Et(D)}function Et(S){Cn(S),Be.remove(S)}function Cn(S){let D=Be.get(S).programs;D!==void 0&&(D.forEach(function(X){ee.releaseProgram(X)}),(S.isShaderMaterial||S.isNodeMaterial)&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,X,V,W,pe){D===null&&(D=on);let Ee=W.isMesh&&W.matrixWorld.determinantAffine()<0,me=yf(S,D,X,V,W);de.setMaterial(V,Ee);let Me=X.index,De=1;if(V.wireframe===!0){if(Me=G.getWireframeAttribute(X),Me===void 0)return;De=2}let Ge=X.drawRange,je=X.attributes.position,Re=Ge.start*De,Je=(Ge.start+Ge.count)*De;pe!==null&&(Re=Math.max(Re,pe.start*De),Je=Math.min(Je,(pe.start+pe.count)*De)),Me!==null?(Re=Math.max(Re,0),Je=Math.min(Je,Me.count)):je!=null&&(Re=Math.max(Re,0),Je=Math.min(Je,je.count));let St=Je-Re;if(St<0||St===1/0)return;ge.setup(W,V,me,X,Me);let ut,ht=J;if(Me!==null&&(ut=M.get(Me),ht=se,ht.setIndex(ut)),W.isMesh)V.wireframe===!0?(de.setLineWidth(V.wireframeLinewidth*vn()),ht.setMode(U.LINES)):ht.setMode(U.TRIANGLES);else if(W.isLine){let Gt=V.linewidth;Gt===void 0&&(Gt=1),de.setLineWidth(Gt*vn()),W.isLineSegments?ht.setMode(U.LINES):W.isLineLoop?ht.setMode(U.LINE_LOOP):ht.setMode(U.LINE_STRIP)}else W.isPoints?ht.setMode(U.POINTS):W.isSprite&&ht.setMode(U.TRIANGLES);if(W.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))ht.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Gt=W._multiDrawStarts,Ae=W._multiDrawCounts,Yt=W._multiDrawCount,st=Me?M.get(Me).bytesPerElement:1,Ui=Be.get(V).currentProgram.getUniforms();for(let Vt=0;Vt<Yt;Vt++)Ui.setValue(U,"_gl_DrawID",Vt),ht.render(Gt[Vt]/st,Ae[Vt])}else if(W.isInstancedMesh)ht.renderInstances(Re,St,W.count);else if(X.isInstancedBufferGeometry){let Gt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ae=Math.min(X.instanceCount,Gt);ht.renderInstances(Re,St,Ae)}else ht.render(Re,St)};function Sh(S,D,X,V){k!==null&&S.isNodeMaterial&&k.setObject(V,S),Mt===!0&&j.setState(S,X,!1),S.transparent===!0&&S.side===qn&&S.forceSinglePass===!1?(S.side=Qt,S.needsUpdate=!0,$s(S,D,V),S.side=Ii,S.needsUpdate=!0,$s(S,D,V),S.side=qn):$s(S,D,V)}this.compile=function(S,D,X=null){X===null&&(X=S),k!==null&&k.renderStart(S,D,X),w=K.get(X),w.init(D),y.push(w),X.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),S!==X&&S.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(w.pushLight(W),W.castShadow&&w.pushShadow(W))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),xn=this.localClippingEnabled,Mt=j.init(this.clippingPlanes,xn),Mt===!0&&j.setGlobalState(this.clippingPlanes,D),k!==null&&ue.render(w.state.shadowsArray,X,D);let V=new Set;return S.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pe=W.material;if(pe)if(Array.isArray(pe))for(let Ee=0;Ee<pe.length;Ee++){let me=pe[Ee];Sh(me,X,D,W),V.add(me)}else Sh(pe,X,D,W),V.add(pe)}),w=y.pop(),k!==null&&k.renderEnd(),V},this.compileAsync=function(S,D,X=null){let V=this.compile(S,D,X);return new Promise(W=>{function pe(){if(V.forEach(function(Ee){let Me=Be.get(Ee).currentProgram;(Me===void 0||Me.isReady())&&V.delete(Ee)}),V.size===0){W(S);return}setTimeout(pe,10)}_t.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Sl=null;function _f(S){Sl&&Sl(S)}function bh(){Ni.stop()}function wh(){Ni.start()}let Ni=new Wd;Ni.setAnimationLoop(_f),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(S){Sl=S,re.setAnimationLoop(S),S===null?Ni.stop():Ni.start()},re.addEventListener("sessionstart",bh),re.addEventListener("sessionend",wh),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;k!==null&&k.renderStart(S,D);let X=re.enabled===!0&&re.isPresenting===!0,V=P!==null&&(z===null||X)&&P.begin(R,z);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(D),D=re.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,D,z),w=K.get(S,y.length),w.init(D),w.state.textureUnits=He.getTextureUnits(),y.push(w),gt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ft.setFromArrayCamera(D):Ke.setFromProjectionMatrix(gt,Tn,D.reversedDepth),xn=this.localClippingEnabled,Mt=j.init(this.clippingPlanes,xn),E=fe.get(S,m.length),E.init(),m.push(E),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let Ee=R.xr.getDepthSensingMesh();Ee!==null&&bl(Ee,D,-1/0,R.sortObjects)}bl(S,D,0,R.sortObjects),E.finish(),k!==null&&k.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(We,Tt),yn=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,yn&&Te.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&j.beginShadows();let W=w.state.shadowsArray;if(ue.render(W,S,D),Mt===!0&&j.endShadows(),(V&&P.hasRenderPass())===!1){let Ee=E.opaque,me=E.transmissive;if(w.setupLights(),D.isArrayCamera){let Me=D.cameras;if(me.length>0)for(let De=0,Ge=Me.length;De<Ge;De++){let je=Me[De];Eh(Ee,me,S,je)}yn&&Te.render(S);for(let De=0,Ge=Me.length;De<Ge;De++){let je=Me[De];Th(E,S,je,je.viewport)}}else me.length>0&&Eh(Ee,me,S,D),yn&&Te.render(S),Th(E,S,D)}z!==null&&I===0&&(He.updateMultisampleRenderTarget(z),He.updateRenderTargetMipmap(z)),V&&P.end(R),S.isScene===!0&&S.onAfterRender(R,S,D),ge.resetDefaultState(),$=-1,Z=null,y.pop(),y.length>0?(w=y[y.length-1],He.setTextureUnits(w.state.textureUnits),Mt===!0&&j.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,k!==null&&k.renderEnd()};function bl(S,D,X,V){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let Ee=D.isArrayCamera?Ft:Ke;if(!S.frustumCulled||S.intersectsFrustum(Ee)){V&&Ot.setFromMatrixPosition(S.matrixWorld).applyMatrix4(gt);let me=ie.update(S),Me=S.material;Me.visible&&E.push(S,me,Me,X,Ot.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let Ee=D.isArrayCamera?Ft:Ke;if(!S.frustumCulled||S.intersectsFrustum(Ee)){let me=ie.update(S),Me=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ot.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Ot.copy(me.boundingSphere.center)),Ot.applyMatrix4(S.matrixWorld).applyMatrix4(gt)),Array.isArray(Me)){let De=me.groups;for(let Ge=0,je=De.length;Ge<je;Ge++){let Re=De[Ge],Je=Me[Re.materialIndex];Je&&Je.visible&&E.push(S,me,Je,X,Ot.z,Re,D)}}else Me.visible&&E.push(S,me,Me,X,Ot.z,null,D)}}}let pe=S.children;for(let Ee=0,me=pe.length;Ee<me;Ee++)bl(pe[Ee],D,X,V)}function Th(S,D,X,V){let{opaque:W,transmissive:pe,transparent:Ee}=S;w.setupLightsView(X),Mt===!0&&j.setGlobalState(R.clippingPlanes,X),V&&de.viewport(ne.copy(V)),W.length>0&&jr(W,D,X),pe.length>0&&jr(pe,D,X),Ee.length>0&&jr(Ee,D,X),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Eh(S,D,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Re=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new mn(1,1,{generateMipmaps:!0,type:Re?Bn:rn,minFilter:Zi,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let pe=w.state.transmissionRenderTarget[V.id],Ee=V.viewport||ne;pe.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);let me=R.getRenderTarget(),Me=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(pe),R.getClearColor(q),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),yn&&Te.render(X);let Ge=R.toneMapping;R.toneMapping=Zn;let je=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),Mt===!0&&j.setGlobalState(R.clippingPlanes,V),jr(S,X,V),He.updateMultisampleRenderTarget(pe),He.updateRenderTargetMipmap(pe),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let Je=0,St=D.length;Je<St;Je++){let ut=D[Je],{object:ht,geometry:Gt,material:Ae,group:Yt}=ut;if(Ae.side===qn&&ht.layers.test(V.layers)){let st=Ae.side;Ae.side=Qt,Ae.needsUpdate=!0,Ah(ht,X,V,Gt,Ae,Yt),Ae.side=st,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(He.updateMultisampleRenderTarget(pe),He.updateRenderTargetMipmap(pe))}R.setRenderTarget(me,Me,De),R.setClearColor(q,ce),je!==void 0&&(V.viewport=je),R.toneMapping=Ge}function jr(S,D,X){let V=D.isScene===!0?D.overrideMaterial:null;for(let W=0,pe=S.length;W<pe;W++){let Ee=S[W],{object:me,geometry:Me,group:De}=Ee,Ge=Ee.material;Ge.allowOverride===!0&&V!==null&&(Ge=V),me.layers.test(X.layers)&&Ah(me,D,X,Me,Ge,De)}}function Ah(S,D,X,V,W,pe){k!==null&&W.isNodeMaterial&&k.setObject(S,W),S.onBeforeRender(R,D,X,V,W,pe),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(R,D,X,V,S,pe),W.transparent===!0&&W.side===qn&&W.forceSinglePass===!1?(W.side=Qt,W.needsUpdate=!0,R.renderBufferDirect(X,D,V,W,S,pe),W.side=Ii,W.needsUpdate=!0,R.renderBufferDirect(X,D,V,W,S,pe),W.side=qn):R.renderBufferDirect(X,D,V,W,S,pe),S.onAfterRender(R,D,X,V,W,pe)}function Rh(S){let D=0;for(let X of S)X.texture!==null&&D++;return D}function $s(S,D,X){D.isScene!==!0&&(D=on);let V=Be.get(S),W=w.state.lights,pe=w.state.shadowsArray,Ee=W.state.version,me=ee.getParameters(S,W.state,pe,D,X,w.state.lightProbeGridArray),Me=ee.getProgramCacheKey(me),De=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let Ge=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=A.get(S.envMap||V.environment,Ge),V.envMapRotation=V.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,De===void 0&&(S.addEventListener("dispose",Xe),De=new Map,V.programs=De,V.programVariants=new Map);let je=De.get(Me);if(je!==void 0){if(V.currentProgram===je&&V.lightsStateVersion===Ee)return Ph(S,me),je}else me.uniforms=ee.getUniforms(S),k!==null&&S.isNodeMaterial&&k.build(S,X,me),S.onBeforeCompile(me,R),je=ee.acquireProgram(me,Me),De.set(Me,je),V.uniforms=me.uniforms;let Re=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Re.clippingPlanes=j.uniform),Ph(S,me),V.needsLights=Mf(S),V.lightsStateVersion=Ee,V.needsLights&&(Re.ambientLightColor.value=W.state.ambient,Re.sunLights.value=W.state.sun,Re.sunLightShadows.value=W.state.sunShadow,Re.directionalLights.value=W.state.directional,Re.directionalLightShadows.value=W.state.directionalShadow,Re.spotLights.value=W.state.spot,Re.spotLightShadows.value=W.state.spotShadow,Re.rectAreaLights.value=W.state.rectArea,Re.ltc_1.value=W.state.rectAreaLTC1,Re.ltc_2.value=W.state.rectAreaLTC2,Re.pointLights.value=W.state.point,Re.pointLightShadows.value=W.state.pointShadow,Re.hemisphereLights.value=W.state.hemi,Re.sunShadowMatrix.value=W.state.sunShadowMatrix,Re.sunShadowCascade.value=W.state.sunShadowCascade,Re.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Re.spotLightMatrix.value=W.state.spotLightMatrix,Re.spotLightMap.value=W.state.spotLightMap,Re.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Rh(w.state.lightProbeGridArray),V.currentProgram=je,V.uniformsList=null,je}function xf(S,D,X,V,W){let pe=Be.get(S),Ee=pe.currentProgram.id+","+V+","+W,me=pe.programVariants.get(Ee);return me===void 0?(me=$s(S,D,X),pe.programVariants.set(Ee,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=V,pe.toneMapping=W),me}function Ch(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=ks.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function Ph(S,D){let X=Be.get(S);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function yf(S,D,X,V,W){D.isScene!==!0&&(D=on),He.resetTextureUnits();let pe=D.fog,Ee=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,me=z===null?R.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:et.workingColorSpace,Me=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,De=A.get(V.envMap||Ee,Me),Ge=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,je=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Re=!!X.morphAttributes.position,Je=!!X.morphAttributes.normal,St=!!X.morphAttributes.color,ut=Zn;V.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ut=R.toneMapping);let ht=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Gt=ht!==void 0?ht.length:0,Ae=Be.get(V),Yt=w.state.lights;if(Mt===!0&&(xn===!0||S!==Z)){let ft=S===Z&&V.id===$;j.setState(V,S,ft)}let st=!1,Ui=!1;V.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Yt.state.version||W.isBatchedMesh&&Ae.batching===!1||!W.isBatchedMesh&&Ae.batching===!0||W.isBatchedMesh&&Ae.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ae.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ae.instancing===!1||!W.isInstancedMesh&&Ae.instancing===!0||W.isSkinnedMesh&&Ae.skinning===!1||!W.isSkinnedMesh&&Ae.skinning===!0||W.isInstancedMesh&&Ae.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ae.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ae.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ae.instancingMorph===!1&&W.morphTexture!==null||Ae.envMap!==De||V.fog===!0&&Ae.fog!==pe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==j.numPlanes||Ae.numIntersection!==j.numIntersection)||Ae.vertexAlphas!==Ge||Ae.vertexTangents!==je||Ae.morphTargets!==Re||Ae.morphNormals!==Je||Ae.morphColors!==St||Ae.morphTargetsCount!==Gt||Ae.numLightProbeGrids!==Rh(w.state.lightProbeGridArray)?st=!0:(Ae.outputColorSpace!==me||Ae.toneMapping!==ut)&&(Ui=!0):(st=!0,Ae.__version=V.version);let Vt=Ae.currentProgram;(st===!0||Ui===!0)&&(Vt=Ui===!0?xf(V,D,W,me,ut):$s(V,D,W),k&&V.isNodeMaterial&&k.onUpdateProgram(V,Vt,Ae));let Qr=!1,gi=!1,Fi=!1,nt=Vt.getUniforms(),Nt=Ae.uniforms;if(de.useProgram(Vt.program)&&(Qr=!0,gi=!0,Fi=!0),V.id!==$&&($=V.id,gi=!0),Qr||Z!==S){de.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),nt.setValue(U,"projectionMatrix",S.projectionMatrix),nt.setValue(U,"viewMatrix",S.matrixWorldInverse);let Ct=nt.map.cameraPosition;Ct!==void 0&&Ct.setValue(U,Rn.setFromMatrixPosition(S.matrixWorld)),xt.logarithmicDepthBuffer&&nt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&nt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),Z!==S&&(Z=S,gi=!0,Fi=!0)}if(Ae.needsLights&&(Yt.state.sunShadowMap.length>0&&nt.setValue(U,"sunShadowMap",Yt.state.sunShadowMap,He),Yt.state.directionalShadowMap.length>0&&nt.setValue(U,"directionalShadowMap",Yt.state.directionalShadowMap,He),Yt.state.spotShadowMap.length>0&&nt.setValue(U,"spotShadowMap",Yt.state.spotShadowMap,He),Yt.state.pointShadowMap.length>0&&nt.setValue(U,"pointShadowMap",Yt.state.pointShadowMap,He)),W.isSkinnedMesh){nt.setOptional(U,W,"bindMatrix"),nt.setOptional(U,W,"bindMatrixInverse");let ft=W.skeleton;ft&&(ft.boneTexture===null&&ft.computeBoneTexture(),nt.setValue(U,"boneTexture",ft.boneTexture,He))}W.isBatchedMesh&&(nt.setOptional(U,W,"batchingTexture"),nt.setValue(U,"batchingTexture",W._matricesTexture,He),nt.setOptional(U,W,"batchingIdTexture"),nt.setValue(U,"batchingIdTexture",W._indirectTexture,He),nt.setOptional(U,W,"batchingColorTexture"),W._colorsTexture!==null&&nt.setValue(U,"batchingColorTexture",W._colorsTexture,He));let Pn=X.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&C.update(W,X,Vt),(gi||Ae.receiveShadow!==W.receiveShadow)&&(Ae.receiveShadow=W.receiveShadow,nt.setValue(U,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(Nt.envMapIntensity.value=D.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=bx()),gi){if(nt.setValue(U,"toneMappingExposure",R.toneMappingExposure),Ae.needsLights&&vf(Nt,Fi),pe&&V.fog===!0&&he.refreshFogUniforms(Nt,pe),he.refreshMaterialUniforms(Nt,V,ve,Le,w.state.transmissionRenderTarget[S.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let ft=b,Ct=0;for(let zn of w.state.lightProbeGridArray)zn.texture!==null&&(ft.textures[Ct]=zn.texture,ft.min[Ct]=zn.boundingBox.min,ft.max[Ct]=zn.boundingBox.max,ft.resolution[Ct]=zn.resolution,ft.intensity[Ct]=zn.intensity,Ct++);for(let zn in ft)ft[zn].length=Ct;Nt.probesSH.value=ft.textures,Nt.probesMin.value=ft.min,Nt.probesMax.value=ft.max,Nt.probesResolution.value=ft.resolution,Nt.probesIntensity.value=ft.intensity}ks.upload(U,Ch(Ae),Nt,He)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ks.upload(U,Ch(Ae),Nt,He),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&nt.setValue(U,"center",W.center),nt.setValue(U,"modelViewMatrix",W.modelViewMatrix),nt.setValue(U,"normalMatrix",W.normalMatrix),nt.setValue(U,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let ft=V.uniformsGroups;for(let Ct=0,zn=ft.length;Ct<zn;Ct++){let Dh=ft[Ct];_e.update(Dh,Vt),_e.bind(Dh,Vt)}}return Vt}function vf(S,D){S.ambientLightColor.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function Mf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(S,D,X){let V=Be.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Be.get(S.texture).__webglTexture=D,Be.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let X=Be.get(S);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,X=0){z=S,Q=D,I=X;let V=null,W=!1,pe=!1;if(S){let me=Be.get(S);if(me.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(U.FRAMEBUFFER,me.__webglFramebuffer),ne.copy(S.viewport),oe.copy(S.scissor),Se=S.scissorTest,de.viewport(ne),de.scissor(oe),de.setScissorTest(Se),$=-1;return}else if(me.__webglFramebuffer===void 0)He.setupRenderTarget(S);else if(me.__hasExternalTextures)He.rebindTextures(S,Be.get(S.texture).__webglTexture,Be.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ge=S.depthTexture;if(me.__boundDepthTexture!==Ge){if(Ge!==null&&Be.has(Ge)&&(S.width!==Ge.image.width||S.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(S)}}let Me=S.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(pe=!0);let De=Be.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(De[D])?V=De[D][X]:V=De[D],W=!0):S.samples>0&&He.useMultisampledRTT(S)===!1?V=Be.get(S).__webglMultisampledFramebuffer:Array.isArray(De)?V=De[X]:V=De,ne.copy(S.viewport),oe.copy(S.scissor),Se=S.scissorTest}else ne.copy(Oe).multiplyScalar(ve).round(),oe.copy(ct).multiplyScalar(ve).round(),Se=mt;if(X!==0&&(V=N),de.bindFramebuffer(U.FRAMEBUFFER,V)&&de.drawBuffers(S,V),de.viewport(ne),de.scissor(oe),de.setScissorTest(Se),W){let me=Be.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,me.__webglTexture,X)}else if(pe){let me=D;for(let Me=0;Me<S.textures.length;Me++){let De=Be.get(S.textures[Me]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Me,De.__webglTexture,X,me)}}else if(S!==null&&X!==0){let me=Be.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,X)}$=-1};function Ih(S){let D=Be.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=xt.textureFormatReadable(S.format),D.__typeReadable=xt.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,X,V,W,pe,Ee,me=0){if(!(S&&S.isWebGLRenderTarget)){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee]),Array.isArray(Me)&&(Me=Me[0]),Me){let De=de.getBoundFramebuffer(U.READ_FRAMEBUFFER);de.bindFramebuffer(U.READ_FRAMEBUFFER,Me);try{let Ge=S.textures[me],je=Ge.format,Re=Ge.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);let Je=Ih(Ge);if(Je.__formatReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-V&&X>=0&&X<=S.height-W&&U.readPixels(D,X,V,W,ae.convert(je),ae.convert(Re),pe)}finally{de.bindFramebuffer(U.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(S,D,X,V,W,pe,Ee,me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Be.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ee!==void 0&&(Me=Me[Ee]),Array.isArray(Me)&&(Me=Me[0]),Me)if(D>=0&&D<=S.width-V&&X>=0&&X<=S.height-W){let De=de.getBoundFramebuffer(U.READ_FRAMEBUFFER);de.bindFramebuffer(U.READ_FRAMEBUFFER,Me);let Ge=S.textures[me],je=Ge.format,Re=Ge.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);let Je=Ih(Ge);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),U.readPixels(D,X,V,W,ae.convert(je),ae.convert(Re),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(U.READ_FRAMEBUFFER,De);let ut=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await md(U,ut,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,St),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(St),U.deleteSync(ut),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,X=0){let V=Math.pow(2,-X),W=Math.floor(S.image.width*V),pe=Math.floor(S.image.height*V),Ee=D!==null?D.x:0,me=D!==null?D.y:0;He.setTexture2D(S,0),de.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Ee,me,W,pe),de.unbindTexture()},this.copyTextureToTexture=function(S,D,X=null,V=null,W=0,pe=0){let Ee,me,Me,De,Ge,je,Re,Je,St,ut=S.isCompressedTexture?S.mipmaps[pe]:S.image;if(X!==null)Ee=X.max.x-X.min.x,me=X.max.y-X.min.y,Me=X.isBox3?X.max.z-X.min.z:1,De=X.min.x,Ge=X.min.y,je=X.isBox3?X.min.z:0;else{let nt=Math.pow(2,-W);Ee=Math.floor(S.width*nt),me=Math.floor(S.height*nt),S.isDataArrayTexture?Me=ut.depth:S.isData3DTexture?Me=Math.floor(ut.depth*nt):Me=1,De=0,Ge=0,je=0}V!==null?(Re=V.x,Je=V.y,St=V.z):(Re=0,Je=0,St=0);let ht=ae.convert(D.format),Gt=ae.convert(D.type),Ae;D.isData3DTexture?(He.setTexture3D(D,0),Ae=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(He.setTexture2DArray(D,0),Ae=U.TEXTURE_2D_ARRAY):(He.setTexture2D(D,0),Ae=U.TEXTURE_2D),de.activeTexture(U.TEXTURE0),de.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),de.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),de.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Yt=de.getParameter(U.UNPACK_ROW_LENGTH),st=de.getParameter(U.UNPACK_IMAGE_HEIGHT),Ui=de.getParameter(U.UNPACK_SKIP_PIXELS),Vt=de.getParameter(U.UNPACK_SKIP_ROWS),Qr=de.getParameter(U.UNPACK_SKIP_IMAGES);de.pixelStorei(U.UNPACK_ROW_LENGTH,ut.width),de.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ut.height),de.pixelStorei(U.UNPACK_SKIP_PIXELS,De),de.pixelStorei(U.UNPACK_SKIP_ROWS,Ge),de.pixelStorei(U.UNPACK_SKIP_IMAGES,je);let gi=S.isDataArrayTexture||S.isData3DTexture,Fi=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let nt=Be.get(S),Nt=Be.get(D),Pn=Be.get(nt.__renderTarget),ft=Be.get(Nt.__renderTarget);de.bindFramebuffer(U.READ_FRAMEBUFFER,Pn.__webglFramebuffer),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let Ct=0;Ct<Me;Ct++)gi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(S).__webglTexture,W,je+Ct),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.get(D).__webglTexture,pe,St+Ct)),U.blitFramebuffer(De,Ge,De+Ee,Ge+me,Re,Je,Re+Ee,Je+me,U.DEPTH_BUFFER_BIT,U.NEAREST);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(W!==0||S.isRenderTargetTexture||Be.has(S)){let nt=Be.get(S),Nt=Be.get(D);de.bindFramebuffer(U.READ_FRAMEBUFFER,H),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,Y);for(let Pn=0;Pn<Me;Pn++)gi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,nt.__webglTexture,W,je+Pn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,nt.__webglTexture,W),Fi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nt.__webglTexture,pe,St+Pn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nt.__webglTexture,pe),W!==0?U.blitFramebuffer(De,Ge,De+Ee,Ge+me,Re,Je,Re+Ee,Je+me,U.COLOR_BUFFER_BIT,U.NEAREST):Fi?U.copyTexSubImage3D(Ae,pe,Re,Je,St+Pn,De,Ge,Ee,me):U.copyTexSubImage2D(Ae,pe,Re,Je,De,Ge,Ee,me);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Fi?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Ae,pe,Re,Je,St,Ee,me,Me,ht,Gt,ut.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Ae,pe,Re,Je,St,ut.width,ut.height,Me,ht,ut.data):U.texSubImage3D(Ae,pe,Re,Je,St,Ee,me,Me,ht,Gt,ut):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,Re,Je,Ee,me,ht,Gt,ut.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,Re,Je,ut.width,ut.height,ht,ut.data):U.texSubImage2D(U.TEXTURE_2D,pe,Re,Je,Ee,me,ht,Gt,ut);de.pixelStorei(U.UNPACK_ROW_LENGTH,Yt),de.pixelStorei(U.UNPACK_IMAGE_HEIGHT,st),de.pixelStorei(U.UNPACK_SKIP_PIXELS,Ui),de.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),de.pixelStorei(U.UNPACK_SKIP_IMAGES,Qr),pe===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Ae),de.unbindTexture()},this.initRenderTarget=function(S){Be.get(S).__webglFramebuffer===void 0&&He.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?He.setTextureCube(S,0):S.isData3DTexture?He.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?He.setTexture2DArray(S,0):He.setTexture2D(S,0),de.unbindTexture()},this.resetState=function(){Q=0,I=0,z=null,de.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}});function Ex(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Ax(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Rx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(sf),this.state=at.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Cx(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ci.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=at.DOLLY;break;case Ci.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=at.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=at.ROTATE}break;case Ci.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=at.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=at.PAN}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(dh)}function Px(n){switch(this.state){case at.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case at.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case at.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Ix(n){this.enabled===!1||this.enableZoom===!1||this.state!==at.NONE||(n.preventDefault(),this.dispatchEvent(dh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(sf))}function Dx(n){this.enabled!==!1&&this._handleKeyDown(n)}function Lx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Pi.ROTATE:if(this.enableRotate===!1){this.state=at.NONE;break}this._handleTouchStartRotate(n),this.state=at.TOUCH_ROTATE;break;case Pi.PAN:if(this.enablePan===!1){this.state=at.NONE;break}this._handleTouchStartPan(n),this.state=at.TOUCH_PAN;break;default:this.state=at.NONE}break;case 2:switch(this.touches.TWO){case Pi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=at.TOUCH_DOLLY_PAN;break;case Pi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=at.TOUCH_DOLLY_ROTATE;break;default:this.state=at.NONE}break;default:this.state=at.NONE}this.state!==at.NONE&&this.dispatchEvent(dh)}function Nx(n){switch(this._trackPointer(n),this.state){case at.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case at.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case at.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case at.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=at.NONE}}function Ux(n){this.enabled!==!1&&n.preventDefault()}function Fx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ox(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var tf,dh,sf,hl,nf,Tx,Lt,an,at,uh,ul,rf=Qi(()=>{hh();tf={type:"change"},dh={type:"start"},sf={type:"end"},hl=new Wi,nf=new pn,Tx=Math.cos(70*Yc.DEG2RAD),Lt=new B,an=2*Math.PI,at={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},uh=1e-6,ul=class extends Dr{constructor(e,t=null){super(e,t),this.state=at.NONE,this.target=new B,this.cursor=new B,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ci.ROTATE,MIDDLE:Ci.DOLLY,RIGHT:Ci.PAN},this.touches={ONE:Pi.ROTATE,TWO:Pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new B,this._lastQuaternion=new jt,this._lastTargetPosition=new B,this._quat=new jt().setFromUnitVectors(e.up,new B(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ns,this._sphericalDelta=new Ns,this._scale=1,this._panOffset=new B,this._rotateStart=new Pe,this._rotateEnd=new Pe,this._rotateDelta=new Pe,this._panStart=new Pe,this._panEnd=new Pe,this._panDelta=new Pe,this._dollyStart=new Pe,this._dollyEnd=new Pe,this._dollyDelta=new Pe,this._dollyDirection=new B,this._mouse=new Pe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ax.bind(this),this._onPointerDown=Ex.bind(this),this._onPointerUp=Rx.bind(this),this._onContextMenu=Ux.bind(this),this._onMouseWheel=Ix.bind(this),this._onKeyDown=Dx.bind(this),this._onTouchStart=Lx.bind(this),this._onTouchMove=Nx.bind(this),this._onMouseDown=Cx.bind(this),this._onMouseMove=Px.bind(this),this._interceptControlDown=Fx.bind(this),this._interceptControlUp=Ox.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=at.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(tf),this.update(),this.state=at.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Lt.copy(t).sub(this.target),Lt.applyQuaternion(this._quat),this._spherical.setFromVector3(Lt),this.autoRotate&&this.state===at.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=an:i>Math.PI&&(i-=an),s<-Math.PI?s+=an:s>Math.PI&&(s-=an),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Lt.setFromSpherical(this._spherical),Lt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Lt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Lt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new B(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new B(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Lt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(hl.origin.copy(this.object.position),hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hl.direction))<Tx?this.object.lookAt(this.target):(nf.setFromNormalAndCoplanarPoint(this.object.up,this.target),hl.intersectPlane(nf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>uh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>uh||this._lastTargetPosition.distanceToSquared(this.target)>uh?(this.dispatchEvent(tf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?an/60*this.autoRotateSpeed*e:an/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Lt.setFromMatrixColumn(t,0),Lt.multiplyScalar(-e),this._panOffset.add(Lt)}_panUp(e,t){this.screenSpacePanning===!0?Lt.setFromMatrixColumn(t,1):(Lt.setFromMatrixColumn(t,0),Lt.crossVectors(this.object.up,Lt)),Lt.multiplyScalar(e),this._panOffset.add(Lt)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Lt.copy(s).sub(this.target);let r=Lt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*t*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=e-i.left,r=t-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(an*this._rotateDelta.x/t.clientHeight),this._rotateUp(an*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Pe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}});var cf={};Lh(cf,{create:()=>Wx});function mh(n,e,t,i){let s=e.face==="e"||e.face==="w",[r,a,o,l]=e.r,c=s?l-a:o-r,u=s?o-r:l-a,h=(d,g,x,v,f,p,_)=>{let T;e.face==="n"?T=[o-x,l-v,o-d,l-g]:e.face==="e"?T=[r+g,l-x,r+v,l-d]:e.face==="w"?T=[o-v,a+d,o-g,a+x]:T=[r+d,a+g,r+x,a+v],n.box(t(T),i+f,i+p,_)};(ph[e.type]??((d,g,x)=>d(0,0,g,x,0,700,"cloth2")))(h,c,u)}function pl(n,e,t,i,s,r,a){for(let o of e)n.box(i(o.r),s,s+r,"wall"),a&&n.box(i(o.r),s+r,s+r+12,"cap");for(let o of t){let l=ns(o),c=ns(o,40),u=yt.windows[o.type];if(u){let h=u[2],d=Math.min(h+u[1],r);h&&n.box(i(l),s,s+h,"wall"),r>d&&(n.box(i(l),s+d,s+r,"wall"),a&&n.box(i(l),s+r,s+r+12,"cap")),n.box(i(c),s+h,s+d,"glass")}else if(o.type==="RL")n.box(i(c),s,s+1100,"glass");else if(o.type==="GD")n.box(i(c),s,s+Math.min(2700,r),"glass");else if(o.type==="LD")n.box(i(c),s,s+2100,"brass");else if(o.into){let h=o.b-o.a,d=o.hinge==="a"?[o.a,o.a+45]:[o.b-45,o.b],g=o.into>0?[o.at,o.at+h]:[o.at-h,o.at];n.box(i(o.axis==="h"?[d[0],g[0],d[1],g[1]]:[g[0],d[0],g[1],d[1]]),s,s+2100,"wood")}}}function Gx(n,e,t){let i=new ui,s=t?2700:n.h-200;n.cells.filter(l=>t?!["shaft","lift"].includes(l.use):!0).forEach(l=>l.parts.forEach(c=>i.box(e(c),-200,t?0:-1,t?gh[l.use]??"slab":"slab")));let a=t?n.wallsCut:n.wallsCut.filter(l=>l.ext),o=t?n.openings:n.openings.filter(l=>n.walls.some(c=>c.ext&&c.axis===l.axis&&c.at===l.at&&c.a<=l.a&&c.b>=l.b));return pl(i,a,o,e,0,s,t),n.balconies.forEach(l=>lf(i,l.r,e,0)),t&&(n.furniture.forEach(l=>mh(i,l,e,0)),n.cells.filter(l=>l.use==="stair").forEach(l=>{let[c,u,h]=l.parts[0],d=(c+h)/2;for(let g=0;g<9;g++)i.box(e([c+100,u+1400+g*300,d-50,u+1700+g*300]),0,165*(g+1),"slab"),i.box(e([d+50,u+1400+g*300,h-100,u+1700+g*300]),0,165*(19-g)*.8,"slab")})),i.group()}function Vx(){let n=new ui,e=l=>l,t=it;n.box([0,0,t.L,t.W],-350,-40,"grass"),[...t.ring,...t.loop].forEach(l=>n.box(l,-40,0,"road")),rs().trackR.forEach(l=>n.box(l,-40,5,"track")),[[0,54300,18e3,57300],[3e4,54300,44e3,57300],[82e3,54300,92e3,57300],[37e3,37800,4e4,73800]].forEach(l=>n.box(l,-40,8,"pave")),t.ramps.forEach(l=>{n.box(l.r,-40,3,"dark"),n.box([l.r[0],l.r[1]-200,l.r[2],l.r[1]],0,900,"wall"),n.box([l.r[0],l.r[3],l.r[2],l.r[3]+200],0,900,"wall")});for(let l of t.places){let c=l.r;if(l.id==="pool"||l.id==="kpool")n.box([c[0]-300,c[1]-300,c[2]+300,c[3]+300],900,930,"white"),n.box(c,930,945,"water");else if(l.id==="water")n.box(c,-40,400,"stone"),n.box([c[0]+300,c[1]+300,c[2]-300,c[3]-300],400,415,"water");else if(l.kind==="deck")n.box(c,-40,900,"pave");else if(l.kind==="park")n.box(c,-40,2,"pave");else if(l.kind==="pergola"){let u=l.id==="perg1"?900:0;n.box(c,u-40,u+20,"pave");for(let h of[c[0]+100,c[2]-300])for(let d of[c[1]+100,c[3]-300])n.box([h,d,h+200,d+200],u,u+2700,"wood");for(let h=c[0];h<c[2];h+=500)n.box([h,c[1],h+90,c[3]],u+2700,u+2900,"wood")}else if(l.kind==="building"){let u=l.id==="club"?5200:3e3;n.box(c,-40,u,"wall"),l.id==="club"&&(n.box([c[0]+5e3,c[1],c[2],c[1]+9600],u,9600,"wall"),n.box([c[0]-1500,c[1]+10500,c[2],c[1]+31500],u,u+250,"dark"),n.box([c[0]-30,c[1]+10500,c[0],c[1]+31e3],300,4300,"glass"))}else n.box(c,-40,15,l.kind==="play"?"track":(l.kind==="lawn","green"))}for(let l=51e3;l<74500;l+=1700)for(let c of[48e3,61700])n.box([l,c,l+700,c+1900],1150,1250,"white"),n.box([l,c,l+700,c+500],1250,1500,"white");let i=n.group(),s=rs().list,r=new Is(new br(.12,.17,2.4,6),fh("wood"),s.length),a=new Is(new wr(1,2),fh("leaf"),s.length*3),o=new lt;return s.forEach((l,c)=>{let u=l.x*zt-dl,h=l.y*zt-fl,d=l.r*zt;r.setMatrixAt(c,o.makeTranslation(u,1.2,h)),[[0,0,0,.8],[.4,.5,.2,.6],[-.35,.35,-.3,.62]].forEach(([g,x,v,f],p)=>a.setMatrixAt(c*3+p,o.compose(new B(u+g*d,2.6+d*.6+x*d,h+v*d),new jt,new B(d*f,d*f,d*f))))}),[r,a].forEach(l=>{l.castShadow=l.receiveShadow=!0,i.add(l)}),i}function Hx(n){let e=new ui,t=o=>o,i=it.basement,s=ra(n);[[24e3,37800,108350,73800],[38e3,9500,91400,37800],[38e3,73800,91400,102100]].forEach(o=>e.box(o,-300,0,"slab")),s.aisles.forEach(o=>e.box(o,0,4,"road"));let r=i.outline;r.forEach((o,l)=>{let c=r[(l+1)%r.length];e.box([Math.min(o[0],c[0])-150,Math.min(o[1],c[1])-150,Math.max(o[0],c[0])+150,Math.max(o[1],c[1])+150],0,1400,"wall")}),s.cols.forEach(o=>e.box(o,0,2700,"dark")),s.bays.forEach((o,l)=>{if(e.box([o.r[0]+50,o.r[1],o.r[2]-50,o.r[3]],4,10,o.kind==="ev"?"ev":o.kind==="access"?"water":"pave"),l*7%10<6){let[c,u,h,d]=o.r,g=(c+h)/2,x=["white","cloth","dark","cloth2"][l*3%4];e.box([g-900,u+350,g+900,d-350],250,850,x),e.box([g-780,u+1200,g+780,d-1200],850,1420,"dark")}}),s.two.forEach(o=>{let[l,c,u,h]=o.r,d=(l+u)/2;e.box([d-130,c+150,d+130,h-150],150,800,"cloth")}),[...n==="B1"?it.ramps:[],...it.flankRamps].forEach(o=>{let[c,u,h,d]=o.r,g=n==="B2"||it.ramps.includes(o);for(let x=0;x<24;x++){let v=(x+.5)/24,f=o.dir>0?1-v:v,p=g?3630*f:-3630*(1-f);e.box([c+(h-c)*x/24,u,c+(h-c)*(x+1)/24,d],p-200,p,"road")}});let a=e.group();for(let o of["A","B"]){let l=Bt(o,n),c=new ui,u=h=>kt(o,h);l.cells.filter(h=>!["drive","two"].includes(h.use)).forEach(h=>h.parts.forEach(d=>c.box(u(d),0,8,"tile"))),pl(c,l.wallsCut,l.openings,u,0,2400,!0),l.blades.forEach(h=>c.box(u(h),0,2420,"dark")),a.add(c.group())}return a}function Wx(n,{onPick:e,onHover:t}){let i=new ol({antialias:!0,alpha:!1});i.setPixelRatio(Math.min(devicePixelRatio,2)),i.shadowMap.enabled=!0,i.shadowMap.type=Xi,i.toneMapping=Lr,i.toneMappingExposure=1.02,n.append(i.domElement);let s=new pr;s.background=new Ye("#d3cec5"),s.fog=new fr("#d3cec5",190,430);let r=new Zt(34,1,.5,700),a=new ul(r,i.domElement);a.enableDamping=!0,a.maxPolarAngle=1.5,a.minDistance=4,a.maxDistance=260,s.add(new Ar("#fdfbf6","#9a9184",1.5));let o=new Pr("#fff1d8",3.1);o.castShadow=!0,o.shadow.mapSize.set(4096,4096),o.shadow.bias=-4e-4,o.shadow.normalBias=.05,s.add(o,o.target);let l=new $t(new $i(900,900).rotateX(-Math.PI/2),new Ds({color:"#d3cec5",roughness:1}));l.position.y=-.4,l.receiveShadow=!0,s.add(l);let c={},u=(I,z)=>c[I]??=z(),h=matchMedia("(prefers-reduced-motion: reduce)").matches,d=new Un,g=!0,x=null,v=[],f=null,p=!1;s.add(d);let _=(I,z,$,Z)=>{o.target.position.set(I,z,$),o.position.set(I-Z*.5,z+Z*1.25,$+Z*.62),Object.assign(o.shadow.camera,{left:-Z,right:Z,top:Z,bottom:-Z,near:1,far:Z*4}),o.shadow.camera.updateProjectionMatrix(),o.shadow.needsUpdate=!0};i.shadowMap.autoUpdate=!1;let T=(I,z,$)=>{I=new B(...I),z=new B(...z);let Z=r.aspect;Z<1.15&&I.sub(z).multiplyScalar(1.15/Z*.9).add(z),$||h?(r.position.copy(I),a.target.copy(z),a.update(),g=!0,x=null):x={t0:performance.now(),a:r.position.clone(),b:I,c:a.target.clone(),d:z}},b=(I,z,$)=>u(`${I}${typeof z=="number"?Pl(I,z):z}${$?"f":"s"}`,()=>Gx(aa(I,z),Z=>Yh(I,Z),$)),E=(I,z,$,Z)=>{let ne=new $t(new Ti((I[2]-I[0])*zt,($-z)*zt,(I[3]-I[1])*zt),new Ps({color:"#c99b3b",transparent:!0,opacity:0,depthWrite:!1}));return ne.position.set((I[0]+I[2])/2*zt-dl,(z+$)/2*zt,(I[1]+I[3])/2*zt-fl),ne.userData=Z,v.push(ne),d.add(ne),ne};function w(I){for(let z of["A","B"]){let $=z==="A"?-1:1;for(let ne of["G",...Array.from({length:10},(oe,Se)=>Se+1)]){let oe=I?.wing===z&&I.level===ne,Se=(oe?b(z,ne,!0):b(z,ne,!1)).clone();Se.position.y=cn(ne)*zt,oe&&(Se.userData.slide=$*35,Se.position.z=h?$*35:0,m={g:Se,to:$*35,t0:performance.now()}),d.add(Se),oe||E(kt(z,[-100,-2e3,44500,23900]),cn(ne),cn(ne)+Js(ne)-250,{go:`${z}/${ne}`,tip:`Wing ${z}, ${ne==="G"?"ground floor":"floor "+ne}`})}let Z=u("roof"+z,()=>{let ne=new ui,oe=q=>kt(z,q),Se=yt.levels.terrace;[[-100,-100,44500,10700],[11300,10700,33100,13100],[-100,13100,44500,23900]].forEach(q=>ne.box(oe(q),Se-200,Se,"slab")),[[-100,-100,44500,100],[-100,23700,44500,23900],[-100,-100,100,10700],[44300,-100,44500,10700],[-100,13100,100,23900],[44300,13100,44500,23900],[-100,10500,11300,10700],[33100,10500,44500,10700],[-100,13100,11300,13300],[33100,13100,44500,13300]].forEach(q=>ne.box(oe(q),Se,Se+1200,"wall")),ne.box(oe([16200,13200,28200,18300]),Se,Se+3e3,"wall");for(let q=2e3;q<14e3;q+=2300)for(let ce of[0,28e3])ne.box(oe([q+ce,1800,q+ce+1900,8800]),Se+300,Se+380,"dark");return ne.group()}).clone();d.add(Z)}}let m=null,y="";function P(I){let z=JSON.stringify(I);if(z===y)return;let $=!y;if(y=z,s.remove(d),d=new Un,s.add(d),v=[],m=null,f=null,l.visible=!0,a.maxDistance=260,I.view==="home"){let Z=I.home,ne=oa(I.wing,Z),oe=new ui,Se=le=>[le[0]+65e3-ne.W/2,le[1]+55800-ne.D/2,le[2]+65e3-ne.W/2,le[3]+55800-ne.D/2];ne.rooms.filter(le=>le.use!=="shaft").forEach(le=>le.parts.forEach(Le=>oe.box(Se(Le),-200,0,gh[le.use]??"stone"))),pl(oe,is(ne.walls.map(le=>({...le,a2:le.axis==="h"?le.r[0]:le.r[1],b2:le.axis==="h"?le.r[2]:le.r[3]})),ne.openings),ne.openings,Se,0,2700,!0),ne.balconies.forEach(le=>lf(oe,le.r,Se,0)),ne.furniture.forEach(le=>mh(oe,le,Se,0)),d.add(oe.group()),_(0,0,0,20);let q=Math.max(.84,ne.W/18600),ce=ne.my?1:-1;T([-4*q,29*q,21*q*ce],[0,0,0],$),a.maxDistance=110}else if(I.view==="club"){let Z=ss(),ne=new ui,oe=Se=>Se.map((q,ce)=>q+(ce%2?39800:54e3));Z.rooms.forEach(Se=>Se.parts.forEach(q=>ne.box(oe(q),-200,0,gh[Se.use]??"stone"))),pl(ne,Z.wallsCut,Z.openings,oe,0,2700,!0),Z.furniture.forEach(Se=>mh(ne,Se,oe,0)),d.add(ne.group()),_(0,0,0,28),T([-30,34,20],[0,0,0],$),a.maxDistance=90}else if(I.view==="base")d.add(u(I.level,()=>Hx(I.level))),_(0,0,0,62),T([-42,128,96],[1,0,4],$);else{d.add(u("site",Vx));let Z=I.view==="floor"?I:null;if(w(Z),_(0,8,0,84),Z){let ne=I.wing==="A"?-1:1,oe=(I.wing==="A"?-29.9:29.9)+ne*35,Se=cn(I.level)*zt;Bt(I.wing,I.level).homes.forEach(ce=>{let le=E(kt(I.wing,ce.r),cn(I.level),cn(I.level)+2750,{go:`${I.wing}/${I.level}/${ce.no}`,tip:`Open ${ce.no}, ${ce.u.name}`});le.position.z+=ne*35}),T([-20,Se+50,oe+ne*41],[-2.8,Se-2,oe+ne*1],$)}else T(I.view==="section"?[-175,30,0]:[-128,78,44],[0,6,0],$)}i.shadowMap.needsUpdate=!0,g=!0}let R=new Ir,F=new Pe,k=I=>{let z=i.domElement.getBoundingClientRect();return F.set((I.clientX-z.left)/z.width*2-1,1-(I.clientY-z.top)/z.height*2),R.setFromCamera(F,r),R.intersectObjects(v)[0]?.object??null},N=null;i.domElement.addEventListener("pointermove",I=>{if(I.buttons||I.pointerType==="touch")return;let z=k(I);z!==f&&(f&&(f.material.opacity=0),z&&(z.material.opacity=.32),f=z,i.domElement.style.cursor=z?"pointer":"grab",g=!0),t(z?.userData.tip,I)}),i.domElement.addEventListener("pointerleave",()=>{f&&(f.material.opacity=0,f=null,g=!0),t()}),i.domElement.addEventListener("pointerdown",I=>{N=[I.clientX,I.clientY],x=null}),i.domElement.addEventListener("pointerup",I=>{if(N&&Math.hypot(I.clientX-N[0],I.clientY-N[1])<6){let z=k(I);z&&e(z.userData.go)}}),a.addEventListener("change",()=>{g=!0});let H=I=>I<.5?4*I*I*I:1-(-2*I+2)**3/2;function Y(){let I=n.clientWidth,z=n.clientHeight;!I||!z||(i.setSize(I,z),r.aspect=I/z,r.updateProjectionMatrix(),g=!0)}new ResizeObserver(Y).observe(n),Y();function Q(I){if(p){if(requestAnimationFrame(Q),m){let z=Math.min(1,(I-m.t0)/1300);m.g.position.z=m.to*H(Math.max(0,z)),i.shadowMap.needsUpdate=!0,g=!0,z>=1&&(m=null)}if(x){let z=Math.min(1,(I-x.t0)/1500),$=H(Math.max(0,z));r.position.lerpVectors(x.a,x.b,$),a.target.lerpVectors(x.c,x.d,$),g=!0,z>=1&&(x=null)}a.update(),g&&(g=!1,i.render(s,r))}}return{show:P,start(){p||(p=!0,Y(),requestAnimationFrame(Q))},stop(){p=!1},zoom(I){r.position.sub(a.target).multiplyScalar(I).add(a.target),g=!0},reset(){let I=JSON.parse(y||"null");return y=y?" ":"",I},info:()=>i.info.render}}var zt,dl,fl,Bx,kx,zx,fh,ui,ph,af,of,gh,lf,hf=Qi(()=>{hh();rf();qs();la();zt=.001,dl=65,fl=55.8,Bx={wall:"#f3f0ea",cap:"#4a4743",slab:"#dedad2",wood:"#b08d68",floorwood:"#cdb593",tile:"#d9d8d3",stone:"#e6e1d8",cloth:"#8e8a83",cloth2:"#c9c2b6",white:"#fbfaf7",dark:"#3b3936",brass:"#a9822f",green:"#7d9069",leaf:"#6f8560",grass:"#a9b58f",road:"#8f8c86",pave:"#d8d1c4",water:"#5f9fab",glass:"#9fc0c6",rug:"#d9cfbf",soil:"#b9ae9b",ev:"#8aa57a",track:"#b5745a"},kx={glass:{transparent:!0,opacity:.34,roughness:.08,metalness:.1,depthWrite:!1},water:{roughness:.12,metalness:.15},brass:{roughness:.35,metalness:.7}},zx={},fh=n=>zx[n]??=new Ds({color:Bx[n],roughness:.86,...kx[n]}),ui=class{constructor(){this.b={}}box(e,t,i,s){return e[2]-e[0]>1&&e[3]-e[1]>1&&i-t>.5&&(this.b[s]??=[]).push([e[0]*zt-dl,t*zt,e[1]*zt-fl,e[2]*zt-dl,i*zt,e[3]*zt-fl]),this}group(){let e=new Un;for(let[t,i]of Object.entries(this.b)){let s=new Float32Array(i.length*72),r=new Float32Array(i.length*72),a=new Uint32Array(i.length*36),o=0,l=0,c=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];for(let d of i)for(let g of c){let x=g.findIndex(T=>T),v=g[x],f=(x+1)%3,p=(x+2)%3,_=o/3;for(let[T,b]of[[0,0],[1,0],[1,1],[0,1]])s[o+x]=d[x+(v>0?3:0)],s[o+f]=d[f+T*3],s[o+p]=d[p+b*3],r[o+x]=v,o+=3;a.set(v>0?[_,_+1,_+2,_,_+2,_+3]:[_,_+2,_+1,_,_+3,_+2],l),l+=6}let u=new En;u.setAttribute("position",new Jt(s,3)),u.setAttribute("normal",new Jt(r,3)),u.setIndex(new Jt(a,1));let h=new $t(u,fh(t));h.castShadow=t!=="glass"&&t!=="water",h.receiveShadow=!0,t==="glass"&&(h.renderOrder=2),e.add(h)}return e}},ph={bed:(n,e,t)=>{n(0,-40,e,60,0,1050,"wood"),n(0,60,e,t,0,280,"wood"),n(30,60,e-30,t-30,280,520,"white"),n(0,t*.42,e,t,300,560,"cloth2"),n(e*.07,110,e*.46,480,520,640,"white"),n(e*.54,110,e*.93,480,520,640,"white")},sofa:(n,e,t)=>{n(0,0,e,t,80,400,"cloth"),n(0,0,e,220,400,780,"cloth"),n(0,0,150,t,400,600,"cloth"),n(e-150,0,e,t,400,600,"cloth");let i=Math.round(e/800);for(let s=0;s<i;s++)n(160+(e-320)*s/i+10,230,160+(e-320)*(s+1)/i-10,t-20,400,480,"cloth2")},chair:(n,e,t)=>{n(0,0,e,t,120,400,"cloth2"),n(0,0,e,160,400,760,"cloth2"),n(0,0,110,t,400,580,"cloth2"),n(e-110,0,e,t,400,580,"cloth2")},stool:(n,e,t)=>{n(20,20,e-20,t-20,420,480,"dark"),n(20,20,e-20,60,480,850,"dark"),n(e/2-40,t/2-40,e/2+40,t/2+40,0,420,"dark")},wardrobe:(n,e,t)=>{n(0,0,e,t-30,0,2400,"wood");let i=Math.max(2,Math.round(e/600));for(let s=0;s<i;s++)n(e*s/i+8,t-30,e*(s+1)/i-8,t,60,2380,"stone")},tall:(n,e,t)=>n(0,0,e,t,0,2100,"wood"),side:(n,e,t)=>n(0,0,e,t,0,480,"wood"),console:(n,e,t)=>{n(0,0,e,t,150,480,"wood"),n(e*.2,20,e*.8,60,750,1450,"dark")},tv:(n,e,t)=>{n(0,0,e,40,0,2500,"wood"),n(0,40,e,t,200,480,"stone"),n(e*.2,50,e*.8,90,800,1550,"dark")},table:(n,e,t)=>{n(0,0,e,t,360,420,"stone"),n(e*.15,t*.15,e*.85,t*.85,0,360,"brass")},rug:(n,e,t)=>n(0,0,e,t,0,18,"rug"),dresser:(n,e,t)=>{n(0,0,e,t,300,760,"wood"),n(e*.2,0,e*.8,30,860,1750,"glass")},desk:(n,e,t)=>{n(0,0,e,t,700,750,"wood"),n(0,0,40,t,0,700,"wood"),n(e-40,0,e,t,0,700,"wood")},tub:(n,e,t)=>{n(0,0,e,t,0,560,"white"),n(90,90,e-90,t-90,560,566,"water")},wc:(n,e,t)=>{n(0,0,e,180,0,820,"white"),n(20,180,e-20,t,0,420,"white")},shower:(n,e,t)=>{n(0,0,e,t,0,30,"stone"),n(0,t-12,e,t,30,2e3,"glass"),n(e/2-110,20,e/2+110,300,2080,2110,"brass")},basin:(n,e,t)=>{n(0,0,e,t,250,800,"wood"),n(0,0,e,t,800,850,"white"),n(0,0,e,20,1050,1850,"glass")},basin2:(n,e,t)=>ph.basin(n,e,t),washer:(n,e,t)=>n(0,0,e,t,0,850,"white"),usink:(n,e,t)=>n(0,0,e,t,0,850,"stone"),counter:(n,e,t)=>{n(0,0,e,t-20,0,850,"cloth2"),n(0,0,e,t,850,890,"dark")},hob:(n,e,t)=>{ph.counter(n,e,t),n(e/2-350,60,e/2+350,t-60,890,900,"brass"),n(e/2-300,0,e/2+300,320,1600,2300,"dark")},fridge:(n,e,t)=>n(0,0,e,t,0,1850,"cloth"),dining6:(n,e,t)=>of(n,e,t,2),dining8:(n,e,t)=>of(n,e,t,3),shoe:(n,e,t)=>n(0,0,e,t,0,1e3,"wood"),pooja:(n,e,t)=>{n(0,0,e,t,0,700,"stone"),n(0,0,e,40,700,2e3,"brass")},planter:(n,e,t)=>{n(0,0,e,t,0,500,"dark"),n(e*.15,t*.15,e*.85,t*.85,500,1700,"leaf")},mill:(n,e,t)=>{n(0,0,e,t,0,220,"dark"),n(0,60,e,130,220,1350,"cloth")},bike:(n,e,t)=>{n(e*.3,0,e*.7,t,0,700,"dark"),n(0,t*.15,e,t*.22,900,1100,"cloth")},bench:(n,e,t)=>n(0,0,e,t,300,450,"dark"),rack:(n,e,t)=>{n(0,0,e,80,0,2100,"dark"),n(0,t-80,e,t,0,2100,"dark"),n(e*.35,t*.2,e*.65,t*.8,0,500,"cloth")},mat:(n,e,t)=>n(0,0,e,t,0,25,"leaf"),tt:(n,e,t)=>{n(0,0,e,t,700,760,"leaf"),n(e*.1,t*.1,e*.9,t*.9,0,700,"dark")},bill:(n,e,t)=>{n(0,0,e,t,0,800,"wood"),n(110,110,e-110,t-110,800,808,"leaf")},court:(n,e,t)=>{n(0,0,e,t,0,12,"leaf"),n(e/2-20,0,e/2+20,t,760,1550,"glass")},stage:(n,e,t)=>n(0,0,e,t,0,t<600?3e3:600,t<600?"dark":"wood"),chairs:(n,e,t)=>af(n,e,t,10,6,460),cinema:(n,e,t)=>af(n,e,t,6,4,850),bin:(n,e,t)=>{n(0,0,e*.45,t,0,1e3,"leaf"),n(e*.55,0,e,t,0,1e3,"cloth")}},af=(n,e,t,i,s,r)=>{for(let a=0;a<i*s;a++){let o=a%i*(e-r)/(i-1),l=Math.floor(a/i)*(t-r)/(s-1);n(o,l,o+r,l+r,0,430,"cloth"),n(o,l,o+r,l+r*.2,430,880,"cloth")}},of=(n,e,t,i)=>{let s=(e-(i===3?2400:1800))/2,r=Math.min(s,250);n(r,420,e-r,t-420,720,760,"wood"),n(e/2-300,t/2-150,e/2+300,t/2+150,0,720,"dark");for(let a=0;a<i;a++){let o=s+(e-2*s)*(a+.5)/i-225;for(let[l,c]of[[30,30],[t-480,t-80]])n(o,l,o+450,l+450,400,460,"cloth2"),n(o,c,o+450,c+50,460,860,"cloth2")}};gh={bed:"floorwood",living:"stone",kitchen:"tile",bath:"tile",util:"tile",store:"floorwood",circ:"stone",lobby:"stone",amenity:"floorwood",service:"tile",open:"grass",fire:"tile",elec:"tile",drive:"road",two:"road",water:"tile"};lf=(n,e,t,i)=>{n.box(t(e),i-200,i,"slab");let s=40;[[e[0],e[1],e[2],e[1]+s],[e[0],e[1],e[0]+s,e[3]],[e[2]-s,e[1],e[2],e[3]]].forEach(r=>{n.box(t(r),i,i+1e3,"glass"),n.box(t(r),i+1e3,i+1050,"dark")})}});qs();la();var Vl={};Lh(Vl,{USE:()=>ca,basement:()=>zl,clubPlan:()=>Bl,dimH:()=>tn,dimV:()=>bn,floorPlan:()=>Ol,ft:()=>Nl,furniture:()=>ha,home:()=>Fl,labels:()=>js,m:()=>hn,openings:()=>Ks,section:()=>Gl,services:()=>ua,sitePlan:()=>kl,size:()=>as,sizeFt:()=>Kh,sqft:()=>Jh,sqm:()=>Cf,txt:()=>tt});qs();la();var hn=n=>(n/1e3).toFixed(2),Nl=n=>{let e=Math.round(n/25.4);return`${Math.floor(e/12)}\u2032${e%12}\u2033`},Cf=n=>(n/1e6).toFixed(1),Jh=n=>Math.round(n/1e6*kh).toLocaleString("en-IN"),as=n=>`${hn(n[0])} \xD7 ${hn(n[1])} m`,Kh=n=>`${Nl(n[0])} \xD7 ${Nl(n[1])}`,ca={bed:"Bedrooms",living:"Living and dining",kitchen:"Kitchen",bath:"Bathrooms",util:"Utility and plant",store:"Storage",circ:"Corridors and foyers",lobby:"Lobby",amenity:"Amenities",service:"Staff and management",shaft:"Shafts",stair:"Stairs",lift:"Lifts",fire:"Fire safety",elec:"Electrical",open:"Open-air space",drive:"Driveway",two:"Two-wheelers",water:"Water"},Sn=n=>String(n).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),te=(n,e="",t="")=>`<rect class="${e}" x="${n[0]}" y="${n[1]}" width="${n[2]-n[0]}" height="${n[3]-n[1]}"${t}/>`,rt=(n,e,t,i,s="",r="")=>`<line class="${s}" x1="${n}" y1="${e}" x2="${t}" y2="${i}"${r}/>`,tt=(n,e,t,i,s="",r="")=>`<text class="${s}" x="${n}" y="${e}" font-size="${i}"${r}>${Sn(t)}</text>`,qt=n=>[(n[0]+n[2])/2,(n[1]+n[3])/2],jh={bed:(n,e)=>te([0,0,n,e],"fu",' rx="40"')+te([n*.06,60,n*.47,480],"fl",' rx="60"')+te([n*.53,60,n*.94,480],"fl",' rx="60"')+`<path class="fl" d="M0 ${e*.36}H${n}M0 ${e*.46}H${n}"/>`,sofa:(n,e)=>te([0,0,n,e],"fu",' rx="90"')+`<path class="fl" d="M130 ${e}V220H${n-130}V${e}"/>`+[1,2].map(t=>rt(130+(n-260)*t/3,220,130+(n-260)*t/3,e,"fl")).join(""),chair:(n,e)=>te([0,0,n,e],"fu",' rx="120"')+`<path class="fl" d="M110 ${e}V190H${n-110}V${e}"/>`,stool:(n,e)=>te([0,0,n,e],"fu",' rx="100"')+rt(40,90,n-40,90,"fl"),wardrobe:(n,e)=>te([0,0,n,e],"fu")+rt(0,e/2,n,e/2,"fl")+Array.from({length:Math.floor(n/130)},(t,i)=>rt(90+i*130,e*.2,60+i*130,e*.8,"fl")).join(""),tub:(n,e)=>te([0,0,n,e],"fu")+te([80,80,n-80,e-80],"fl wetf",` rx="${e*.4}"`),wc:(n,e)=>te([0,0,n,190],"fu")+`<ellipse class="fu" cx="${n/2}" cy="${e*.64}" rx="${n*.46}" ry="${e*.36}"/>`,shower:(n,e)=>te([0,0,n,e],"fu wetf")+`<path class="fl" d="M0 0L${n} ${e}M${n} 0L0 ${e}"/><circle class="fu" cx="${n/2}" cy="${e/2}" r="110"/>`,basin:(n,e)=>te([0,0,n,e],"fu")+`<ellipse class="fl wetf" cx="${n/2}" cy="${e*.56}" rx="${n*.34}" ry="${e*.3}"/>`,basin2:(n,e)=>te([0,0,n,e],"fu")+[.27,.73].map(t=>`<ellipse class="fl wetf" cx="${n*t}" cy="${e*.56}" rx="${n*.16}" ry="${e*.32}"/>`).join(""),washer:(n,e)=>te([0,0,n,e],"fu")+`<circle class="fl" cx="${n/2}" cy="${e/2}" r="${n*.34}"/>`,usink:(n,e)=>te([0,0,n,e],"fu")+te([n*.2,e*.2,n*.8,e*.85],"fl wetf",' rx="40"'),counter:(n,e)=>te([0,0,n,e],"fu")+(e<720&&n>2200?te([n*.4,e*.2,n*.4+750,e*.8],"fl wetf",' rx="40"'):""),hob:(n,e)=>te([0,0,n,e],"fu")+[[.38,.33],[.62,.33],[.38,.7],[.62,.7]].map(([t,i])=>`<circle class="fl" cx="${n/2+(t-.5)*1100}" cy="${e*i}" r="95"/>`).join(""),fridge:(n,e)=>te([0,0,n,e],"fu")+`<path class="fl" d="M0 0L${n} ${e}M${n} 0L0 ${e}"/>`,tall:(n,e)=>te([0,0,n,e],"fu")+rt(0,e,n,0,"fl"),tv:(n,e)=>te([0,0,n,e],"fu")+te([n*.18,e*.2,n*.82,e*.36],"ink"),console:(n,e)=>jh.tv(n,e),dining6:(n,e)=>Zh(n,e,2),dining8:(n,e)=>Zh(n,e,3),pooja:(n,e)=>te([0,0,n,e],"fu")+`<circle class="fl" cx="${n/2}" cy="${e/2}" r="${Math.min(n,e)*.3}"/>`,rug:(n,e)=>te([0,0,n,e],"rug")+te([120,120,n-120,e-120],"rug"),dresser:(n,e)=>te([0,0,n,e],"fu")+rt(n*.2,50,n*.8,50,"fl"),planter:(n,e)=>te([0,0,n,e],"fu")+`<circle class="green" cx="${n/2}" cy="${e/2}" r="${n*.42}"/>`,mill:(n,e)=>te([0,0,n,e],"fu",' rx="60"')+te([n*.15,e*.25,n*.85,e*.95],"fl")+rt(0,e*.15,n,e*.15,"fl"),bike:(n,e)=>te([n*.3,0,n*.7,e],"fu",' rx="100"')+rt(0,e*.2,n,e*.2,"fl"),bench:(n,e)=>te([0,0,n,e],"fu",' rx="60"'),rack:(n,e)=>te([0,0,n,e],"fl")+te([n*.1,e*.1,n*.4,e*.4],"fu")+te([n*.6,e*.1,n*.9,e*.4],"fu")+te([n*.35,e*.6,n*.65,e*.95],"fu"),tt:(n,e)=>te([0,0,n,e],"fu")+(n>e?rt(n/2,-150,n/2,e+150,"fl"):rt(-150,e/2,n+150,e/2,"fl")),bill:(n,e)=>te([0,0,n,e],"fu")+te([110,110,n-110,e-110],"fl green"),court:(n,e)=>te([0,0,n,e],"fl")+`<path class="fl" d="M0 460H${n}M0 ${e-460}H${n}M${n/2} 0V${e}M${n/2-1980} 0V${e}M${n/2+1980} 0V${e}M760 0V${e}M${n-760} 0V${e}M0 ${e/2}H${n/2-1980}M${n/2+1980} ${e/2}H${n}"/>`,stage:(n,e)=>te([0,0,n,e],"fu")+rt(0,e*.8,n,e*.8,"fl"),chairs:(n,e)=>qh(n,e,10,6,460),cinema:(n,e)=>qh(n,e,6,4,850),bin:(n,e)=>te([0,0,n,e],"fu")+`<circle class="fl" cx="${n*.3}" cy="${e/2}" r="200"/><circle class="fl" cx="${n*.7}" cy="${e/2}" r="200"/>`},qh=(n,e,t,i,s)=>Array.from({length:t*i},(r,a)=>{let o=a%t*(n-s)/(t-1),l=Math.floor(a/t)*(e-s)/(i-1);return te([o,l,o+s,l+s],"fu",` rx="${s*.2}"`)}).join(""),Zh=(n,e,t)=>{let i=n>e?(n-(t===3?2400:1800))/2:420,s=420;return Array.from({length:t},(r,a)=>{let o=i+(n-2*i)*(a+.5)/t-225;return te([o,30,o+450,480],"fu",' rx="90"')+te([o,e-480,o+450,e-30],"fu",' rx="90"')}).join("")+[0,1].map(r=>te(r?[n-480,e/2-225,n-30,e/2+225]:[30,e/2-225,480,e/2+225],"fu",' rx="90"')).join("")+te([Math.min(i,250),s,n-Math.min(i,250),e-s],"fu",' rx="40"')},Pf={s:0,n:180,e:-90,w:90};function ha(n){return`<g class="lay-furniture">${n.map(e=>{let[t,i]=qt(e.r),s=e.face==="e"||e.face==="w",r=e.r[2]-e.r[0],a=e.r[3]-e.r[1],o=s?a:r,l=s?r:a,c=(jh[e.type]??((u,h)=>te([0,0,u,h],"fu",' rx="40"')))(o,l);return`<g class="item" data-tip="${Sn(e.label)}, ${hn(o)} \xD7 ${hn(l)} m" transform="translate(${t} ${i}) rotate(${Pf[e.face]??0}) translate(${-o/2} ${-l/2})">${c}</g>`}).join("")}</g>`}var If=n=>{let e=yt.doors[n.type]??yt.windows[n.type];return`${n.type}: ${e[0]}, ${hn(n.b-n.a)} m wide`};function Ks(n,e){return`<g class="lay-openings">${n.map(t=>{let i=ns(t),s=t.axis==="h",r=/^W/.test(t.type),a=(l,c)=>s?rt(t.a,t.at+l,t.b,t.at+l,c):rt(t.at+l,t.a,t.at+l,t.b,c),o="";if(r)o=te(i,"glass")+a(-100,"wl")+a(0,"wl")+a(100,"wl");else if(t.type==="LD")o=a(-40,"wl")+a(40,"wl");else if(t.type==="RL")o=te(i,"glass")+a(0,"rail");else if(t.type==="GD")o=te(i,"glass")+a(0,"wl2");else if(t.into){let l=t.b-t.a,c=t.hinge==="a"?t.a:t.b,u=t.hinge==="a"?t.b:t.a,h=t.at+t.into*l,d=s?t.into>0==(t.hinge==="a")?0:1:t.into>0==(t.hinge==="a")?1:0;o=s?rt(c,t.at,c,h,"leaf")+`<path class="arc" d="M${c} ${h}A${l} ${l} 0 0 ${d} ${u} ${t.at}"/>`:rt(t.at,c,h,c,"leaf")+`<path class="arc" d="M${h} ${c}A${l} ${l} 0 0 ${d} ${t.at} ${u}"/>`}else(t.type==="SD"||t.type==="D3")&&(o=a(-35,"wl2")+a(35,"wl"));return`<g class="op" data-tip="${Sn(If(t))}">${o}${te(ns(t,500),"hit")}</g>`+(e?tt(...s?[(t.a+t.b)/2,t.at+(t.at<200?480:-230)]:[t.at+(t.at<200?430:-380),(t.a+t.b)/2+80],t.type,190,"tag"):"")}).join("")}</g>`}function Df(n,e,t,i){let s;for(let r of n.clear){let a=r[2]-r[0]-e,o=r[3]-r[1]-t;for(let l=0;l<=8;l++)for(let c=0;c<=8;c++){let u=a<0?r[0]+a/2:r[0]+a*l/8,h=o<0?r[1]+o/2:r[1]+o*c/8,d=[u,h,u+e,h+t],g=i.reduce((f,p)=>f+ln(sa(p,d)),0)+(a<0?1e5:0)+(o<0?1e5:0),x=Math.hypot(u+e/2-(r[0]+r[2])/2,h+t/2-(r[1]+r[3])/2),v=g*1.2+x*90+(r===n.clear[0]?0:3e5);(!s||v<s.sc)&&(s={sc:v,x:u+e/2,y:h})}}return s}var Ll=(n,e)=>n.length*e*.53;function js(n,e,{fs:t=260,dims:i=!0,short:s={}}={}){return`<g class="lay-labels">${n.filter(r=>r.use!=="shaft"||r.label).map(r=>{let a=Math.max(...r.clear.map(_=>_[2]-_[0])),o=s[r.id]??r.name,l=o.split(" "),c=t,u=[o];if(Ll(o,c)>a-100&&l.length>1){let _;for(let T=1;T<l.length;T++){let b=l.slice(0,T).join(" "),E=l.slice(T).join(" "),w=Math.max(b.length,E.length);(!_||w<_.k)&&(_={k:w,l:[b,E]})}u=_.l}let h=Math.max(...u.map(_=>_.length));if(c=Math.min(c,(a-80)/(h*.53)),c<105)return"";let d=i&&r.size?[as(r.size),Kh(r.size)]:[],g=Math.min(c*.78,(a-80)/(17*.5)),x=Math.max(...u.map(_=>Ll(_,c)),...d.map(_=>Ll(_,g))),v=u.length*c*1.15+d.length*g*1.2,f=Df(r,x,v,e),p=f.y+c*.85;return u.map((_,T)=>{let b=tt(f.x,p,_,c,"rn");return p+=c*1.15,b}).join("")+d.map(_=>{let T=tt(f.x,p-c*.1,_,g,"rd lay-dims");return p+=g*1.2,T}).join("")}).join("")}</g>`}function tn(n,e,t,i=290,s=hn){let r=rt(n[0],e,n.at(-1),e,"dl");n.forEach(a=>{r+=rt(a,t,a,e+Math.sign(e-t)*150,"dx")+rt(a-90,e+90,a+90,e-90,"dt")});for(let a=1;a<n.length;a++){let o=n[a]-n[a-1],l=s(o),c=Math.min(i,o/(l.length*.6));c>i*.45&&(r+=tt((n[a]+n[a-1])/2,e-i*.35,l,c,"dn"))}return r}function bn(n,e,t,i=290,s=hn){let r=rt(e,n[0],e,n.at(-1),"dl");n.forEach(a=>{r+=rt(t,a,e+Math.sign(e-t)*150,a,"dx")+rt(e-90,a+90,e+90,a-90,"dt")});for(let a=1;a<n.length;a++){let o=n[a]-n[a-1],l=s(o),c=Math.min(i,o/(l.length*.6)),u=(n[a]+n[a-1])/2;c>i*.45&&(r+=tt(e-i*.35,u,l,c,"dn",` transform="rotate(-90 ${e-i*.35} ${u})"`))}return r}var Lf=n=>n.filter(e=>e.use==="stair").map(e=>{let[t,i,s]=e.parts[0],r=t+100,a=s-100,o=(t+s)/2,l="";for(let c=0;c<=9;c++)l+=rt(r,i+1400+c*300,a,i+1400+c*300,"fl");return l+te([o-50,i+1400,o+50,i+4100],"fu")+`<path class="wl2" d="M${r+620} ${i+900}V${i+4500}H${a-620}V${i+1e3}M${a-760} ${i+1200}L${a-620} ${i+950}L${a-480} ${i+1200}"/>`}).join(""),Qh=n=>n.filter(e=>e.use==="lift").map(e=>{let t=e.clear[0],i=yt.lifts[e.id==="L3"?"S":"P"],[s]=qt(t),r=i.cabin[0],a=i.cabin[1],o=(t[1]+t[3])/2,l=[s-r/2,o-a/2,s+r/2,o+a/2];return te(l,"fu")+`<path class="fl" d="M${l[0]} ${l[1]}L${l[2]} ${l[3]}M${l[2]} ${l[1]}L${l[0]} ${l[3]}"/>`}).join(""),eu=(n,e=[])=>`<g class="lay-structure">${e.map(t=>te(t,"rcw",' data-tip="Concrete core wall, 200 mm"')).join("")}${n.map(t=>te(t,"col",` data-tip="Concrete wall-column, ${hn(Math.min(t[2]-t[0],t[3]-t[1]))} \xD7 ${hn(Math.max(t[2]-t[0],t[3]-t[1]))} m"`)).join("")}</g>`,Nf=["wc","shower","basin","basin2","tub","washer","usink","counter"];function ua(n,e,t,i){let s="";return n.filter(r=>!["shaft","lift"].includes(r.use)).forEach(r=>r.clear.forEach(a=>{let[o,l]=qt(a),c=a[2]-a[0];(c>4200?[o-c/4,o+c/4]:[o]).forEach(h=>{s+=`<g data-tip="Ceiling light point"><circle class="sv-l" cx="${h}" cy="${l}" r="130"/><path class="sv-l" d="M${h-92} ${l-92}l184 184m0 -184l-184 184"/></g>`}),["bed","living"].includes(r.use)&&ln(a)>9e6&&(s+=te([o-450,a[1]+120,o+450,a[1]+320],"sv-a",' data-tip="Air-conditioner point"'))})),t.filter(r=>/^(D1|D2|D3|D4)$/.test(r.type)).forEach(r=>{let a=r.hinge==="a"?r.b+160:r.a-160,[o,l]=r.axis==="h"?[a,r.at-170]:[r.at+170,a];s+=`<circle class="sv-s" cx="${o}" cy="${l}" r="70" data-tip="Switch plate, 1.2 m high"/>`,r.type==="D1"&&(s+=te([r.a-800,r.at+(r.into>0?120:-320),r.a-300,r.at+(r.into>0?320:-120)],"sv-s",' data-tip="Distribution board"'))}),e.filter(r=>Nf.includes(r.type)).forEach(r=>{let[a,o]=qt(r.r),l=i.map(c=>[Math.min(Math.max(a,c[0]),c[2]),Math.min(Math.max(o,c[1]),c[3])]).sort((c,u)=>Math.hypot(c[0]-a,c[1]-o)-Math.hypot(u[0]-a,u[1]-o))[0];s+=`<path class="sv-w" d="M${a} ${o}H${l[0]}V${l[1]}"/><circle class="sv-w dot" cx="${a}" cy="${o}" r="90" data-tip="Water and drain point: ${Sn(r.label)}"/>`}),`<g class="lay-services">${i.map(r=>te(r,"sv-shaft")).join("")}${s}</g>`}var Uf='<defs><pattern id="hat" width="260" height="260" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="ht" x1="0" y1="0" x2="0" y2="260"/></pattern><pattern id="pav" width="900" height="900" patternUnits="userSpaceOnUse"><path class="pv" d="M0 0H900M0 0V900"/></pattern></defs>',os=(n,e,t)=>({box:n,svg:`<svg xmlns="http://www.w3.org/2000/svg" class="sheet ${t}" viewBox="${n[0]} ${n[1]} ${n[2]-n[0]} ${n[3]-n[1]}" preserveAspectRatio="xMidYMid meet">${Uf}${e}</svg>`}),tu=(n,e)=>n.map(t=>te(t.r,"deck")+te([t.r[0]+50,t.r[1]+50,t.r[2]-50,t.r[3]-50],"rail")+"").join(""),Qs=(n,e,t)=>`<g transform="translate(${n} ${e}) scale(${t})" class="north" data-tip="North is to the right"><circle r="900"/><path d="M-520 0L700 0M700 0L300 -260M700 0L300 260"/><text x="0" y="-300" font-size="480">N</text></g>`;function Fl(n,e){let t=oa(n,e),i=e.type,s=t.tr,r=y=>Pt(y,s),a=t.my?1:-1,o=t.my?t.D:0,l=t.my?0:t.D,c=Xs.filter(y=>y[3]<=10800&&(i==="2B"?y[0]>=16e3&&y[2]<=28400:y[2]<=t.W+300)).map(y=>r(i==="2B"?[y[0]-16200,y[1],y[2]-16200,y[3]]:y)),u=t.balconies.map(y=>({...y,clear:[y.clear],use:"open",parts:[y.r]})),h=[...t.rooms.filter(y=>y.use==="shaft").flatMap(y=>y.parts),...(i==="2B"?[[-600,5900,0,6500],[t.W,5900,t.W+600,6500]]:[[0,t.D,11400,t.D+700]]).map(r)],d=y=>[...new Set(t.walls.filter(P=>P.axis==="v"&&P.a<=y&&P.b>=y).map(P=>P.at))].sort((P,R)=>P-R),g=y=>[...new Set(t.walls.filter(P=>P.axis==="h"&&P.a<=y&&P.b>=y).map(P=>P.at))].sort((P,R)=>P-R),x=[...t.furniture.filter(y=>y.type!=="rug").map(y=>y.r),...t.openings.map(Vh).filter(Boolean)],v=t.openings.filter(y=>y.axis==="h"&&y.at===o).flatMap(y=>[y.a,y.b]).sort((y,P)=>y-P),f=o+a*2e3,p=y=>f+a*y,_=i==="2B"?0:1300,T=l-a*_,b=r([0,t.D,11400,t.D+1300]),E=(_?te(b,"court",' data-tip="Open-air ventilation court"')+tt(qt(b)[0],qt(b)[1]+80,"Ventilation court, open to the sky",230,"rd"):"")+tu(t.balconies)+t.rooms.map(y=>y.parts.map(P=>te(P,"rm u-"+y.use,` data-room="${y.id}" data-tip="${Sn(y.name)}, ${as(y.size)}"`)).join("")).join("")+ha(t.furniture)+is(t.walls.map(y=>({...y,a2:y.axis==="h"?y.r[0]:y.r[1],b2:y.axis==="h"?y.r[2]:y.r[3]})),t.openings).map(y=>te(y.r,"wall")).join("")+Ks(t.openings,!0)+eu(c)+ua(t.rooms,t.furniture,t.openings,h)+js([...t.rooms,...u],x,{fs:270})+`<g class="lay-dims">${tn([0,...v,t.W],p(700),f)}${tn(d(o-a*300),p(1400),f)}${tn([-100,t.W+100],p(2100),f,320)}${tn(d(l+a*300),T-a*800,T)}${bn(g(300),-1100,-100)}${bn([-100,t.D+100],-1900,-100,320)}${bn(g(t.W-300),t.W+1200,t.W+100)}</g>`+Qs(t.W+900,Math.min(p(2100),T-a*800)+400,.7),w=Math.min(p(2700),T-a*1300),m=Math.max(p(2700),T-a*1300);return os([-2700,w,t.W+2e3,m],E,"s-home")}function Ol(n,e){let t=aa(n,e),i=n==="A",s=_=>i?23800-_:_,r=_=>i?[_[0],23800-_[3],_[2],23800-_[1]]:_,a=typeof e=="number",o=[...t.cells.filter(_=>_.use==="shaft").flatMap(_=>_.parts),...a?[[0,10600,11400,13200],[33e3,10600,44400,13200]]:[]],l=t.furniture.filter(_=>_.type!=="rug").map(_=>_.r),c={wet:"Wet riser",erise:"Electrical",drise:"Data",lobL:"Fire lobby 1",lobR:"Fire lobby 2",refuse:"Refuse",wrise:"Water",hk:"Cleaning",powder:"Common bath",L1:"Lift 1",L2:"Lift 2",L3:"Service lift"},u=Ys.x.map(_=>_[0]),h=Ys.y.map(_=>_[0]),d="";a?t.homes.forEach(_=>{let T=t.openings.find(w=>w.unit===_.no&&w.type==="D1"),b=(T.a+T.b)/2,E=[18250,26150].sort((w,m)=>Math.abs(w-b)-Math.abs(m-b))[0];d+=`<path class="escape" d="M${b} ${T.at===10600?10200:13600}V11900H${E}V${s(19e3)}" data-tip="Escape route from ${_.no}"/>`}):d=[[18250,1],[26150,1]].map(([_])=>`<path class="escape" d="M${_} 11900V${s(19e3)}"/>`).join("")+(e==="G"?[17600,26800].map(_=>`<path class="escape" d="M${_} ${s(21500)}V${s(24900)}"/>`).join(""):"");let g=`<g class="lay-fire">${t.cells.filter(_=>_.use==="fire"||_.use==="stair").flatMap(_=>_.parts.map(T=>te(T,"firef"))).join("")}${d}</g>`,x=t.homes.map(_=>`<g class="home" data-home="${_.no}" tabindex="0" role="button" aria-label="Open home ${_.no}, ${_.u.name}">${te(_.r,"hh",` data-tip="Open ${_.no}, ${_.u.name}"`)}</g>`).join(""),v=`<g class="far-only">${t.homes.map(_=>{let[T,b]=qt(_.r);return te([T-3100,b-1750,T+3100,b+1850],"plate")+tt(T,b-450,_.no,1250,"hn big")+tt(T,b+480,`${_.u.bhk} BHK`,780,"hn2")+tt(T,b+1400,`${Jh(_.carpet)} sq ft`,780,"hn2")}).join("")}</g>`,f=[[i?26800:-2500,"Pool side"],[i?-2500:26800,"Garden side"]].map(([_,T])=>tt(22200,_,T,760,"sn")).join(""),p=(a?te([0,10600,11400,13200],"court")+te([33e3,10600,44400,13200],"court")+[5700,38700].map(_=>tt(_,12e3,"Ventilation court",300,"rd")).join(""):"")+tu(t.balconies)+t.cells.map(_=>_.parts.map(T=>te(T,"rm u-"+_.use,_.unit==="core"||!_.key.includes(".")?` data-room="${_.key}" data-tip="${Sn(_.name)}, ${as(_.size)}"`:"")).join("")).join("")+Lf(t.cells)+Qh(t.cells)+ha(t.furniture)+t.wallsCut.map(_=>te(_.r,"wall")).join("")+Ks(t.openings)+eu(t.blades,t.coreWalls)+ua(t.cells.filter(_=>_.use!=="stair"),t.furniture,t.openings,o)+g+js(t.cells,l,{fs:a?250:600,short:a?c:{...c,sky:void 0}})+x+v+`<g class="lay-dims">${Ys.x.map(([_,T])=>rt(_,-2e3,_,24400,"gr")+`<circle class="gb" cx="${_}" cy="-5400" r="620"/>`+tt(_,-5150,T,720,"gn")).join("")}${Ys.y.map(([_,T])=>{let b=s(_);return rt(-400,b,44800,b,"gr")+`<circle class="gb" cx="-3200" cy="${b}" r="620"/>`+tt(-3200,b+250,T,720,"gn")}).join("")}${tn(u,-3700,-2300,640)}${bn(h,-1400,-300,640)}${tn([-100,44500],28300,27300,680)}${bn([-100,23900],46300,44600,680)}</g>`+Qs(46600,-4900,1)+f;return os([-4100,-6300,48e3,29100],p,"s-floor"+(a?"":" s-ground"))}var Bl=()=>{let n=ss(),e=n.furniture.map(s=>s.r),t=[0,5e3,8e3,11e3,22e3],i=[0,4800,9600,16e3,22400,32e3];return os([-3200,-2800,24500,33800],n.rooms.map(s=>s.parts.map(r=>te(r,"rm u-"+s.use,` data-tip="${Sn(s.name)}, ${as(s.size)}"`)).join("")).join("")+ha(n.furniture)+n.wallsCut.map(s=>te(s.r,"wall")).join("")+Ks(n.openings,!0)+js(n.rooms,e,{fs:380})+ua(n.rooms,n.furniture,n.openings,[[8e3,13e3,8400,13400]])+`<g class="lay-dims">${tn(t,-900,-100,320)}${tn([-100,22100],-1700,-100,360)}${bn(i,-900,-100,320)}${bn([-100,32100],-2e3,-100,360)}</g>`+Qs(23500,-1700,.8),"s-ground")},Ul=n=>n.map(e=>e.join()).join(" ");function kl(){let n=it,e=rs(),t=h=>te(h,"road"),i=Object.fromEntries(n.places.map(h=>[h.id,h])),s=[];for(let h=51e3;h<74500;h+=1700)s.push(r(h,48e3),r(h,61700));function r(h,d){return te([h,d,h+700,d+1900],"fu",' rx="120"')+rt(h,d+550,h+700,d+550,"fl")}let a=h=>{let d=f=>kt(h,f),g=d([-100,-100,44500,23900]),x=Bt(h,10),v=d([19e3,13200,25400,16e3]);return`<g class="pick" data-go="${h}/G" tabindex="0" role="button" aria-label="Open Wing ${h}"><title>Wing ${h}</title>${x.balconies.map(f=>te(d(f.r),"deck rail")).join("")}${te(g,"roof")}${te(d([300,300,44100,23500]),"roof2")}${te(d([-100,10700,11300,13100]),"road ns")}${te(d([33100,10700,44500,13100]),"road ns")}${te(v,"roof2")}${te(d([29e3,1500,43e3,9e3]),"pv",' data-tip="Solar panels"')}${te(d([1500,1500,15500,9e3]),"pv",' data-tip="Solar panels"')}${tt(62200,qt(g)[1]+(h==="A"?5900:-3e3),"Wing "+h,3e3,"big")}${tt(62200,qt(g)[1]+(h==="A"?8500:-500),"Ground + 10 floors",1800,"rd")}</g>`},o=h=>{let[d,g]=qt(h.r),x=h.r[2]-h.r[0],v=h.r[3]-h.r[1],f="";if(h.kind==="water")f=te(h.r,"pool",h.id==="water"?"":' rx="250"')+te([h.r[0]+350,h.r[1]+350,h.r[2]-350,h.r[3]-350],"pool2",' rx="200"');else if(h.kind==="deck")f=te(h.r,"deck")+te(h.r,"pavf");else if(h.kind==="park"){f=te(h.r,"road");for(let y=0;y<=h.bays;y++)f+=rt(h.r[0],h.r[1]+y*2500,h.r[2],h.r[1]+y*2500,"bayl")}else if(h.kind==="pergola"){f=te(h.r,"deck");for(let y=h.r[0]+400;y<h.r[2];y+=700)f+=rt(y,h.r[1],y,h.r[3],"perg")}else h.kind==="lawn"||h.kind==="garden"?f=te(h.r,h.kind==="lawn"?"lawn":"gard",' rx="900"'):h.kind==="play"?f=te(h.r,"play",' rx="700"'):f=te(h.r,"roof")+(x>9e3?te([h.r[0]+400,h.r[1]+400,h.r[2]-400,h.r[3]-400],"roof2"):"");let p=v>x*1.3,_=h.name.length*1900*.53>Math.max(x,v)*.95,T=h.name.split(" "),b=Math.ceil(T.length/2),E=_&&T.length>1?[T.slice(0,b).join(" "),T.slice(b).join(" ")]:[h.name],w=Math.min(1900,Math.max(x,v)*.95/(Math.max(...E.map(y=>y.length))*.53)),m=x<6e3&&v<6500;return`<g class="pick" data-place="${h.id}" tabindex="0" role="button" aria-label="${Sn(h.name)}" data-tip="${Sn(h.name)}, ${hn(x)} \xD7 ${hn(v)} m">${f}${h.id==="deck"?tt(63e3,47900,"Pool deck",1500,"sn"):m?"":E.map((y,P)=>tt(d,g+w*.33+(P-(E.length-1)/2)*w*1.1-(h.id==="pool"?700:0),y,w,"sn",p?` transform="rotate(-90 ${d} ${g})"`:"")).join("")}${h.id==="pool"?tt(d,g+2400,"25.00 \xD7 10.00 m",1600,"rd"):""}</g>`},l=kt("A",[-100,-100,44500,23900]),c=kt("B",[-100,-100,44500,23900]),u=te([0,0,n.L,n.W],"plot")+'<path class="walkf" d="M0 54300H18000V51000H30000V54300H44000V57300H30000V60600H18000V57300H0Z"/>'+te([82e3,54300,92e3,57300],"walkf")+te([37e3,37800,4e4,73800],"walkf")+n.ring.map(t).join("")+n.loop.map(t).join("")+rs().trackR.map(h=>te(h,"trk",' data-tip="Walking and jogging track"')).join("")+n.gates.map(h=>`<g class="pick" data-gate="${h.id}" data-tip="${Sn(h.name+": "+h.info)}">${te(h.r,h.id==="gped"?"walkf":"road")}${rt(0,h.r[1],0,h.r[3],"gate")}</g>`).join("")+n.ramps.map(h=>te(h.r,"ramp",` data-tip="${h.name}, slope 1 in 8"`)+`<path class="arrow" d="M${h.r[h.dir>0?0:2]+h.dir*3e3} ${qt(h.r)[1]}h${h.dir*2e4}m${-h.dir*1100} -700l${h.dir*1100} 700l${-h.dir*1100} 700"/>`).join("")+o(i.deck)+s.join("")+n.places.filter(h=>h.id!=="deck").map(o).join("")+`<g class="trees">${e.list.map(h=>`<circle cx="${h.x}" cy="${h.y}" r="${h.r}"/><circle class="in" cx="${h.x-h.r*.2}" cy="${h.y-h.r*.2}" r="${h.r*.55}"/>`).join("")}</g>`+a("A")+a("B")+n.harvest.map(([h,d])=>`<circle class="rwh" cx="${h}" cy="${d}" r="900" data-tip="Rainwater recharge pit"/>`).join("")+`<polygon class="base lay-structure" points="${Ul(n.basement.outline)}"/>`+tt(-2300,21800,"Entry",1800,"sn",' transform="rotate(-90 -2300 21500)"')+tt(-2300,90100,"Exit",1800,"sn",' transform="rotate(-90 -2300 90100)"')+tt(-2300,55800,"Walk in",1800,"sn",' transform="rotate(-90 -2300 55800)"')+tt(23500,22200,"Ramp down",1700,"sn")+tt(23500,90500,"Ramp up",1700,"sn")+tt(65e3,6100,"Fire-engine and service road, 6 m wide",1700,"rd")+tt(65e3,106700,"Fire-engine and service road, 6 m wide",1700,"rd")+`<g class="lay-dims">${tn([0,l[0],l[2],n.L],-2600,0,1900)}${tn([0,n.L],-5600,0,2e3)}${bn([0,l[1],l[3],c[1],c[3],n.W],n.L+3600,n.L,1900)}${bn([0,n.W],n.L+7200,n.L,2e3)}</g>`+Qs(-4200,-4200,2);return os([-7800,-8500,n.L+8800,n.W+2500],u,"s-site")}function zl(n){let e=it,t=ra(n),i=(o,l)=>l.parts.map(c=>kt(o,c)),s=`<polygon class="bfill" points="${Ul(e.basement.outline)}"/>`;s+=t.aisles.map(o=>te(o,"aisle")).join(""),n==="B1"&&(s+=[[84900,9500,91400,37800],[84900,73800,91400,102100]].map(o=>te(o,"aisle",' data-tip="Delivery and service bay"')).join("")),s+=t.bays.map(o=>{let l=o.r[1]<45e3||o.r[1]>56e3&&o.r[1]<6e4,[c,u]=qt(o.r);return`<g data-tip="Bay ${o.no}, ${hn(o.r[2]-o.r[0])} \xD7 5.00 m${o.kind==="ev"?", EV charger":o.kind==="access"?", accessible":""}">${te(o.r,"bay "+o.kind)}${tt(c,u+250,o.kind==="ev"?"EV":o.kind==="access"?"Accessible":o.no.slice(3),o.kind==="access"?560:760,"bn")}</g>`}).join("");for(let o of["A","B"]){let l=Bt(o,n);s+=l.cells.map(u=>i(o,u).map(h=>te(h,"rm u-"+u.use,` data-tip="${Sn(u.name)}, ${as(u.size)}"`)).join("")).join(""),s+=t.two.filter(u=>u.wing===o).map(u=>te(u.r,"bay two")).join(""),s+=l.wallsCut.map(u=>te(kt(o,u.r),"wall")).join(""),s+=`<g class="lay-structure">${[...l.coreWalls.map(u=>te(kt(o,u),"rcw")),...l.blades.map(u=>te(kt(o,u),"col"))].join("")}</g>`;let c=[e.wing[o].x,e.wing[o].y,0,e.wing[o].my];s+=Ks(l.openings.map(u=>Zs(u,c))),s+=Qh(l.cells.map(u=>({...u,clear:u.clear.map(h=>kt(o,h))}))),s+=js(l.cells.filter(u=>u.use!=="drive"&&!(u.core&&!["sky","st1","st2"].includes(u.id))).map(u=>({...u,clear:u.clear.map(h=>kt(o,h)),label:1})),[],{fs:720,dims:!0})}s+=`<g class="lay-structure">${t.cols.map(o=>te(o,"col",' data-tip="Concrete column, 0.60 \xD7 0.90 m"')).join("")}</g>`;let r=(o,l,c,u)=>`<path class="arrow" d="M${o} ${l}l${c} ${u}m${c?-Math.sign(c)*900:-600} ${u?-Math.sign(u)*900:-600}L${o+c} ${l+u}l${c?-Math.sign(c)*900:600} ${u?-Math.sign(u)*900:600}"/>`,a=[...n==="B1"?e.ramps.map(o=>({...o,t:o.dir>0?"From the entry gate":"To the exit gate"})):[],...e.flankRamps];return s+=a.map(o=>te(o.r,"ramp",` data-tip="${Sn(o.name)}, slope 1 in 8"`)+r(o.dir>0?o.r[0]+2500:o.r[2]-2500,qt(o.r)[1]+1e3,o.dir*22e3,0)+tt(qt(o.r)[0],qt(o.r)[1]-300,o.t??o.name,1600,"sn")).join(""),s+=r(47900,42e3,0,-16e3)+r(47900,69600,0,16e3)+r(56e3,46400,2e4,0)+r(76e3,65200,-2e4,0)+r(76500,50500,0,10500),s+=`<polygon class="bout" points="${Ul(e.basement.outline)}"/><g class="lay-dims">${tn([24e3,38e3,91400,108350],6600,9500,1800)}${tn([24e3,108350],3200,9500,1900)}${bn([9500,37800,73800,102100],112200,108350,1800)}</g>`+Qs(28500,16e3,2.2)+`<g class="lay-fire">${["A","B"].map(o=>Bt(o,n).cells.filter(l=>l.use==="fire"||l.use==="stair").flatMap(l=>i(o,l).map(c=>te(c,"firef"))).join("")).join("")}</g>`,os([n==="B1"?6e3:14e3,500,114500,103500],s,"s-site s-base")}function Gl(){let n=yt.levels,e=o=>-o,t=it,i=o=>o,s=te([-3e3,0,t.W+3e3,12500],"earth"),r=[[9500,102100]];s+=te([9500,e(0)+300,102100,e(n.B2)+400],"void")+[n.B1,n.B2].map(o=>te([9500,e(o),102100,e(o)+300],"wall")).join("")+te([9500,0,9800,7660],"wall")+te([101800,0,102100,7660],"wall")+te([9500,0,102100,350],"wall");for(let[o,l]of[["A",14e3],["B",73800]]){let c=h=>o==="A"?l+23800-h:l+h,u=(h,d,g,x,v)=>te([Math.min(c(h),c(d)),e(x),Math.max(c(h),c(d)),e(g)],v);for(let h of["G",...Array.from({length:10},(d,g)=>g+1)]){let d=cn(h),g=Js(h);s+=`<g class="pick" data-go="${o}/${h}" tabindex="0" role="button" aria-label="Wing ${o}, ${h==="G"?"ground floor":"floor "+h}" data-tip="Wing ${o}, ${h==="G"?"ground floor":"floor "+h}">`+u(0,10600,d,d+g,h==="G"?"rm u-lobby":"rm u-living")+u(10600,13200,d,d+g,"rm u-circ")+u(13200,23800,d,d+g,h==="G"?"rm u-open":"rm u-lift")+u(-100,23900,d+g-200,d+g,"wall")+[0,10600,13200,23800].map(x=>u(x-100,x+100,d,d+g-200,"wall")).join("")+(h!=="G"?u(-2e3,-100,d-200,d,"wall")+u(-2e3,-1950,d,d+1100,"glass"):"")+tt(c(5300),e(d+g/2)+550,h==="G"?"Ground":"Floor "+h,1700,"rn")+"</g>"}s+=u(-100,100,n.terrace,n.terrace+1200,"wall")+u(23700,23900,n.terrace,n.terrace+1200,"wall")+u(13200,16e3,n.terrace,n.terrace+3e3,"rm u-lift")+tt(c(11900),e(n.terrace+4300),"Wing "+o,3e3,"big");for(let h of[13300,15900])s+=u(h-100,h+100,n.B2,n.terrace+3e3,"wall")}s+=te([46800,e(900),64800,0],"wall")+te([50800,e(900),60800,e(-300)],"pool2")+tt(55800,e(1500),"Pool",1700,"sn")+tt(55800,2650,"Basement 1: parking",1700,"sn")+tt(55800,6250,"Basement 2: parking, EV charging, plant",1700,"sn")+rt(-3e3,0,9500,0,"wl2")+rt(102100,0,t.W+3e3,0,"wl2");let a=[n.B2,n.B1,0,...Array.from({length:11},(o,l)=>n.F1+l*n.typ)];return s+=a.map(o=>rt(-7e3,e(o),-3200,e(o),"dx")+tt(-7300,e(o)+300,(o>=0?"+":"\u2212")+Math.abs(o/1e3).toFixed(2),1650,"dn e")).join(""),s+=`<g class="lay-dims">${tn([0,14e3,37800,73800,97600,t.W],11e3,9500,1800)}${bn([-n.terrace,0],t.W-5500,t.W-13500,1900)}</g>`,os([-13500,-47e3,t.W+3500,13e3],s,"s-site s-sec")}var nu=[["Permissions",["Plot size, shape, soil and north direction. All four are assumed here.","Allowed floor space, height, side margins and distance between the wings under the local rules.","How carpet, balcony and refuge areas are counted for RERA and for the sale agreement."]],["Structure",["Every column, wall, slab and beam size. The 200 mm wall-columns are a proposal, not a calculation.","The wide span in the middle of each wing (12.0 m along, 10.4 m deep), which may need deeper beams.","Earthquake and wind design, foundations and soil report.","Columns of the clubhouse, which stand over the basement parking.","The load of soil, trees, the pool and fire engines on the basement roof."]],["Fire safety",["Refuge area: size, level and count. Floor 7 is only a suggestion.","Stair width, smoke control, fire lift lobby and escape distances.","Sprinklers, hydrants, alarm, pump size and fire-water storage.","Fire-engine access: 6 m road, gate width, turning corners and ladder positions.","Smoke extract and a second way out from each basement."]],["Light and air",["The 2.4 m wide ventilation courts and the 1.2 m wide shafts. Local rules may ask for more at this height.","The kitchen, utility and powder room of the 2 BHK home, which open to a shaft and not to an outside wall.","Bathrooms 2, 3 and 4, which have no window and need exhaust fans.","Heat on the east and west sides, and shading depth.","Privacy between kitchens and bathrooms that face each other across a court."]],["Water, power and waste",["Water demand, tank sizes, treatment plants and rainwater pits.","Electrical load, transformer, generators and EV charging load, and the gas supply.","Pipe routes, slopes and space above ceilings.","Lift count and waiting time."]],["Access and parking",["Wheelchair routes, ramps, toilets and accessible homes.","Number and size of car bays, turning circles, ramp slope and headroom. Local rules decide how many bays are needed.","Traffic at the two gates."]]];var _i={groups:[{title:"Rooms fill every home and never overlap",pass:85,fail:0},{title:"Areas add up",pass:23,fail:0},{title:"Columns, stairs, lifts and shafts line up on every level",pass:2432,fail:0},{title:"Every wet room touches a plumbing shaft or the ventilation court",pass:110,fail:0},{title:"Daylight: window area is at least one tenth of each bedroom and living room",pass:12,fail:0},{title:"Room sizes meet the targets set for this concept",pass:37,fail:0},{title:"Doors and windows sit in real walls",pass:2551,fail:0},{title:"Furniture fits: inside rooms, no clashes, doors can open",pass:13784,fail:0},{title:"You can walk from the front door into every room (600 mm wide body)",pass:44,fail:0},{title:"Stairs climb exactly one storey",pass:11,fail:0},{title:"Escape distance from each front door to the nearest fire lobby is under 22.5 m",pass:91,fail:0},{title:"Site: nothing overlaps, everything is inside the boundary",pass:514,fail:0},{title:"Basements: bays are clear of columns, aisles and rooms",pass:8837,fail:0}],parking:{B1:{cars:90,ev:0,access:2,two:130},B2:{cars:90,ev:48,access:2,two:0}},totals:{homes:91,mix:{"2B":11,"3B":62,"4B":18},floors:[{wing:"A",level:"G",gross:10704e5,homes:0,carpet:0},{wing:"A",level:1,gross:101568e4,homes:5,carpet:7787e5},{wing:"A",level:2,gross:101568e4,homes:5,carpet:7787e5},{wing:"A",level:3,gross:101568e4,homes:5,carpet:7787e5},{wing:"A",level:4,gross:101568e4,homes:5,carpet:7787e5},{wing:"A",level:5,gross:101568e4,homes:5,carpet:7787e5},{wing:"A",level:6,gross:101568e4,homes:5,carpet:7787e5},{wing:"A",level:7,gross:101568e4,homes:4,carpet:78024e4},{wing:"A",level:8,gross:101568e4,homes:4,carpet:78024e4},{wing:"A",level:9,gross:101568e4,homes:4,carpet:78024e4},{wing:"A",level:10,gross:101568e4,homes:4,carpet:78024e4},{wing:"B",level:"G",gross:10704e5,homes:0,carpet:0},{wing:"B",level:1,gross:101568e4,homes:5,carpet:7787e5},{wing:"B",level:2,gross:101568e4,homes:5,carpet:7787e5},{wing:"B",level:3,gross:101568e4,homes:5,carpet:7787e5},{wing:"B",level:4,gross:101568e4,homes:5,carpet:7787e5},{wing:"B",level:5,gross:101568e4,homes:5,carpet:7787e5},{wing:"B",level:6,gross:101568e4,homes:4,carpet:78024e4},{wing:"B",level:7,gross:101568e4,homes:4,carpet:78024e4},{wing:"B",level:8,gross:101568e4,homes:4,carpet:78024e4},{wing:"B",level:9,gross:101568e4,homes:4,carpet:78024e4},{wing:"B",level:10,gross:101568e4,homes:4,carpet:78024e4}],needCars:171},worstEscape:6550,sun:{december:{hours:3.9166666666666665,first:10.083333333333337,last:13.916666666666698},march:{hours:2.9166666666666665,first:10.583333333333341,last:13.416666666666694},june:{hours:3.25,first:10.416666666666673,last:13.583333333333362}},light:{"3B":{master:.43422913719943423,bed2:.24404673864812898,bed3:.24404673864812898,living:.3135906472964841},"4B":{master:.43422913719943423,bed2:.24404673864812898,bed3:.24404673864812898,bed4:.3845982639661696,living:.25862068965517243},"2B":{master:.2426827474628622,living:.29081632653061223,bed2:.2426827474628622}}};var Ne=n=>document.getElementById(n),{sqm:vh,sqft:Yr,size:Xx,sizeFt:Yx,m:Vs}=Vl,Xr=Wh(),xh=[["furniture","Furniture",1],["dims","Sizes",1],["structure","Structure",0],["services","Water and power",0],["fire","Fire escape",0]],qr=new Set(xh.filter(n=>n[2]).map(n=>n[0])),mi="plan",we={},fi,wt,An,_h,ji=n=>n==="G"?"Ground floor":n==="B1"?"Basement 1":n==="B2"?"Basement 2":"Floor "+n,qx=()=>{let[n,e,t]=decodeURIComponent(location.hash.slice(1)).split("/");if(n==="club"||n==="section")return{view:n};if(n==="B1"||n==="B2")return{view:"base",level:n};if(n==="A"||n==="B"){let i=e==="G"?"G":Math.min(10,Math.max(1,+e||1)),s=t&&Bt(n,i).homes.find(r=>r.no===t);return s?{view:"home",wing:n,level:i,home:s}:{view:"floor",wing:n,level:i}}return{view:"site"}},Zr=n=>{location.hash=n};function Zx(){let n=e=>`<div class="lv"><span class="ln">${e==="G"?"G":e}</span>${["A","B"].map(t=>{let i=Bt(t,e),s=i.homes.map(r=>r.u.bhk).join(" \xB7 ").replace(/ \u00b7 /g," ");return`<a href="#${t}/${e}" data-k="${t}/${e}" aria-label="Wing ${t}, ${ji(e)}" title="Wing ${t}, ${ji(e)}${i.homes.length?", homes of "+s+" BHK":""}">${i.homes.length?i.homes.slice(0,e==="G"?0:3-(i.homes.length===4?1:0)).map(r=>`<i style="flex:${r.u.W}"></i>`).join(""):'<i class="g"></i>'}</a>`}).join("<b></b>")}</div>`;Ne("tower").innerHTML=`<div class="brand"><strong>Dvaya Residences</strong><span>Concept plans, Baner, Pune</span></div><a class="wide" href="#site" data-k="site">Site plan</a><div class="heads"><span></span><span>Wing A</span><b></b><span>Wing B</span></div><div class="stack">${[10,9,8,7,6,5,4,3,2,1,"G"].map(n).join("")}<div class="pool" aria-hidden="true"></div></div><div class="under">${["B1","B2"].map(e=>`<a href="#${e}" data-k="${e}">${ji(e)}</a>`).join("")}</div><a class="wide" href="#club" data-k="club">Clubhouse</a><a class="wide" href="#section" data-k="section">Side cut and heights</a><div class="foot"><button class="btn" id="bMust">For your architect</button><button class="btn" id="bCheck">Plan checks</button></div>`,Ne("bMust").onclick=()=>uf(jx()),Ne("bCheck").onclick=()=>uf(Qx())}var di=(n,e,t="")=>`<table class="${t}"><thead><tr>${n.map((i,s)=>`<th${s?' class="r"':""}>${i}</th>`).join("")}</tr></thead><tbody>${e.map(i=>`<tr${i.attr??""}>${(i.c??i).map((s,r)=>`<td${r?' class="r"':""}>${s}</td>`).join("")}</tr>`).join("")}</tbody></table>`,Hs=n=>`<dl class="facts">${n.map(([e,t,i])=>`<div><dt>${e}</dt><dd>${t}${i?`<small>${i}</small>`:""}</dd></div>`).join("")}</dl>`,Ws=n=>[`${Yr(n)} sq ft`,`${vh(n)} sq m`],ml=n=>`<h3>Colours</h3><ul class="legend">${[...new Set(n)].filter(e=>ca[e]).map(e=>`<li><i class="u-${e}"></i>${ca[e]}</li>`).join("")}</ul>`,gl=n=>di(["Space","Clear size","Area"],n.map(e=>({attr:` data-room="${e.key??e.id}"`,c:[e.name+(e.info?`<small>${e.info}</small>`:""),`${Xx(e.size)}<small>${Yx(e.size)}</small>`,`${vh(e.net)} sq m<small>${Yr(e.net)} sq ft</small>`]})));function Jx(){let n="";if(we.view==="site"){let e=ln([0,0,it.L,it.W]);n=Hs([["Plot",`${(e/40468564224e-1).toFixed(2)} acres`,`${Vs(it.L)} \xD7 ${Vs(it.W)} m, assumed`],["Homes",Xr.homes,`${Xr.mix["2B"]} two, ${Xr.mix["3B"]} three, ${Xr.mix["4B"]} four BHK`],["Between the wings","35.80 m","pool and garden, all of it car free"],["Cars",_i.parking.B1.cars+_i.parking.B2.cars,`basement bays, plus 12 for visitors; ${Xr.needCars} needed`]])+"<h3>Homes in each wing</h3>"+di(["Wing","2 BHK","3 BHK","4 BHK"],["A","B"].map(t=>{let i={2:0,3:0,4:0};for(let s=1;s<=10;s++)Bt(t,s).homes.forEach(r=>i[r.u.bhk]++);return[`<a href="#${t}/1">Wing ${t}</a>`,i[2],i[3],i[4]]}))+"<h3>Outdoor places</h3>"+di(["Place","Size"],it.places.map(t=>({attr:` data-place="${t.id}" tabindex="0"`,c:[t.name+`<small>${t.info}</small>`,`${Vs(t.r[2]-t.r[0])} \xD7 ${Vs(t.r[3]-t.r[1])} m<small>${Yr(ln(t.r))} sq ft</small>`]})))+`<h3>Sun on the pool</h3><p>The middle of the pool gets direct sun for about ${_i.sun.december.hours.toFixed(1)} hours in December, ${_i.sun.march.hours.toFixed(1)} in March and ${_i.sun.june.hours.toFixed(1)} in June, around midday. The wings shade it at other times. This assumes the long sides face east and west, at Pune's latitude.</p>`}if(we.view==="base"){let e=_i.parking[we.level],t=Hh(it.basement.outline),i=["A","B"].flatMap(s=>Bt(s,we.level).cells.filter(r=>!["drive"].includes(r.use)&&!r.core).map(r=>({...r,name:r.name+`<small>Wing ${s} side</small>`})));n=Hs([["Floor area",...Ws(t)],["Car bays",e.cars,`2.50 \xD7 5.00 m, ${e.access} accessible at 3.60 m wide`],we.level==="B2"?["EV charging",e.ev,"bays marked EV"]:["Two-wheelers",e.two,"bays, 0.90 \xD7 2.00 m"],["Floor level",`\u2212${Math.abs(cn(we.level)/1e3).toFixed(2)} m`,"3.63 m floor to floor"]])+"<p>Cars come down on the Wing A side and leave on the Wing B side, so traffic runs one way. Ramps are 1 in 8 and 4.00 m wide. Aisles are 6.50 m.</p><h3>Rooms</h3>"+gl(i)+ml([...i.map(s=>s.use),"stair","lift"])}if(we.view==="floor"){let e=Bt(we.wing,we.level),t=e.homes.length,i=e.cells.filter(s=>!s.key.includes(".")||s.core);n=Hs([["Whole floor",...Ws(e.gross)],t?["Homes",t,e.homes.map(s=>s.u.bhk).sort().join(", ")+" BHK"]:["Entrance","Front end","3.00 m wide glass doors"],["Floor level",`+${(e.elev/1e3).toFixed(2)} m`,`${(e.h/1e3).toFixed(2)} m floor to floor`],["Ceiling",t?"2.85 m":"4.20 m",t?"3.10 m to the slab":"below the false ceiling"]]),t&&(n+=`<h3>Homes on this floor</h3><div class="homes">${e.homes.map(s=>`<a href="#${we.wing}/${we.level}/${s.no}" data-home="${s.no}"><strong>${s.no}</strong><span>${s.u.bhk} BHK, ${s.aspect.toLowerCase()} side, faces ${Il(we.wing,s)}</span><span class="r">${Yr(s.carpet)} sq ft carpet</span></a>`).join("")}</div>`+di(["Home","Carpet","Balcony","Built-up"],e.homes.map(s=>[s.no,...[s.carpet,s.balcony,s.builtUp].map(r=>`${Yr(r)}<small>${vh(r)} sq m</small>`)]))),n+=`<h3>${t?"Shared spaces":"Rooms"}</h3>`+gl(i.map(s=>we.level===7&&s.id==="sky"?{...s,name:"Sky garden and refuge",info:"Proposed refuge floor. Architect to confirm the level and size"}:s))+"<h3>Stairs, lifts and doors</h3>"+di(["Item","Size"],Kx(we.level))+ml(e.cells.map(s=>s.use))}if(we.view==="home"){let e=we.home,t=e.u;n=Hs([["Carpet area",...Ws(e.carpet)],["Built-up area",...Ws(e.builtUp)],["Balconies",...Ws(e.balcony)],["Side",e.aspect,`faces ${Il(we.wing,e)}`]])+"<h3>Rooms</h3>"+gl([...t.rooms.filter(i=>i.use!=="shaft"),...t.balconies.map(i=>({...i,size:i.size}))])+'<p class="note">Sizes are clear, wall to wall. Open rooms are measured to the line where they meet.</p><h3>Doors and windows</h3>'+di(["Type","Width \xD7 height","Count"],Object.entries(t.openings.reduce((i,s)=>{let r=s.b-s.a,a=s.type+r;return(i[a]??={o:s,w:r,n:0}).n++,i},{})).sort().map(([,{o:i,w:s,n:r}])=>{let a=yt.doors[i.type]??yt.windows[i.type],o=yt.doors[i.type]?a[2]:a[1];return[`${i.type}<small>${a[0]}</small>`,`${Vs(s)} \xD7 ${Vs(o)} m`,r]}))+"<h3>Walls and ceiling</h3>"+di(["Part","Size"],[["Outside and party walls","200 mm"],["Inside walls","100 mm"],["Concrete wall-columns","200 mm, hidden in walls"],["Floor to slab","3.10 m"],["Floor to false ceiling","2.85 m"]])+ml(t.rooms.map(i=>i.use))}if(we.view==="club"){let e=ss();n=Hs([["Floor area",...Ws(ln([0,0,22200,32200]))],["Badminton hall","9.00 m","clear height"],["Other rooms","4.20 m","clear height"]])+"<h3>Rooms</h3>"+gl(e.rooms.map(t=>({...t,key:t.id})))+ml(e.rooms.map(t=>t.use))}we.view==="section"&&(n=Hs([["Ground to roof","37.95 m","plus a 1.20 m parapet"],["Ground floor","4.95 m","floor to floor"],["Floors 1 to 10","3.30 m","floor to floor"],["Each basement","3.63 m","floor to floor"]])+"<h3>Every floor</h3>"+di(["Floor","Level","Wing A","Wing B"],[10,9,8,7,6,5,4,3,2,1].map(e=>[ji(e),`+${(cn(e)/1e3).toFixed(2)} m`,...["A","B"].map(t=>`<a href="#${t}/${e}">${Bt(t,e).homes.length} homes</a><small>${Bt(t,e).homes.map(i=>i.u.bhk).sort().join(", ")} BHK</small>`)]))),Ne("panel").innerHTML=`<div class="in">${n}<p class="note">Concept design. Not for construction until a licensed architect and a structural engineer approve it.</p></div>`,Ne("panel").scrollTop=0}var Kx=n=>{let e=yt.stair;return[["Emergency stairs",typeof n=="number"?"2 stairs, 1.30 m flights<small>20 steps of 165 \xD7 300 mm</small>":"2 stairs, 1.30 m flights<small>30 steps of 165 \xD7 300 mm, straight out to the garden</small>"],["Passenger lifts",`2, cabin 1.60 \xD7 1.50 m<small>${yt.lifts.P.load}</small>`],["Service and fire lift",`1, cabin 1.50 \xD7 2.40 m<small>${yt.lifts.S.load}</small>`],["Corridor",`2.40 m clear<small>${n==="G"?"runs end to end":"21.60 m long, a window at each end"}</small>`],["Fire doors","1.10 \xD7 2.10 m"]]},jx=()=>`<h2>For your architect and engineer</h2><p>These plans are a concept. Before anyone builds from them, licensed professionals must check each point below.</p><div class="must">${nu.map(([n,e])=>`<section><h3>${n}</h3><ul>${e.map(t=>`<li>${t}</li>`).join("")}</ul></section>`).join("")}</div>`,Qx=()=>`<h2>Plan checks</h2><p>The computer tests the data file every time a plan changes. These tests prove the drawings agree with each other. They do not replace an engineer.</p>${di(["Test","Points tested","Result"],_i.groups.map(n=>[n.title,n.pass.toLocaleString("en-IN"),n.fail?`${n.fail} to fix`:"Passed"]))}`;function uf(n){Ne("sheetBody").innerHTML=n,Ne("sheet").showModal();let e=Ne("sheetBody").querySelector("h2");e.tabIndex=-1,e.focus({preventScroll:!0}),Ne("sheet").scrollTop=0}Ne("sheetClose").onclick=()=>Ne("sheet").close();Ne("sheet").onclick=n=>{n.target===Ne("sheet")&&Ne("sheet").close()};var ey=()=>we.view==="site"?kl():we.view==="base"?zl(we.level):we.view==="floor"?Ol(we.wing,we.level):we.view==="home"?Fl(we.wing,we.home):we.view==="club"?Bl():Gl(),ty=()=>Ne("svg").firstElementChild,_l=()=>{ty().setAttribute("viewBox",wt.join(" "));let n=Ne("svg").getBoundingClientRect();Ne("svg").classList.toggle("far",we.view==="floor"&&we.level!=="G"&&Math.min(n.width/wt[2],n.height/wt[3])<.03)},yl=()=>{let n=fi.box,e=Ne("svg").getBoundingClientRect(),t=60,i=innerWidth<=960?122:64,s=12,r=n[2]-n[0],a=n[3]-n[1];if(!e.width)return wt=[n[0],n[1],r,a],_l();let o=Math.max(r/(e.width-2*s),a/(e.height-t-i));wt=[(n[0]+n[2])/2-e.width*o/2,(n[1]+n[3])/2-(t+(e.height-t-i)/2)*o,e.width*o,e.height*o],_l()};function vl(n,e,t){let i=Ne("svg").getBoundingClientRect(),s=Math.max(wt[2]/i.width,wt[3]/i.height),r=wt[0]+wt[2]/2+((e??i.width/2)-i.width/2)*s,a=wt[1]+wt[3]/2+((t??i.height/2)-i.height/2)*s,o=Math.max(fi.box[2]-fi.box[0],(fi.box[3]-fi.box[1])*i.width/i.height),l=Math.min(o*1.4,Math.max(o/30,wt[2]*n));n=l/wt[2],wt=[r-(r-wt[0])*n,a-(a-wt[1])*n,l,wt[3]*n],_l()}var pi=new Map,xl=0,Jr=0,Qn=Ne("svg");Qn.addEventListener("wheel",n=>{n.preventDefault();let e=Qn.getBoundingClientRect();vl(Math.exp(Math.sign(n.deltaY)*Math.min(.35,Math.abs(n.deltaY)*.0016)),n.clientX-e.left,n.clientY-e.top)},{passive:!1});Qn.addEventListener("pointerdown",n=>{if(pi.set(n.pointerId,[n.clientX,n.clientY]),xl=0,pi.size===2){let[e,t]=[...pi.values()];Jr=Math.hypot(e[0]-t[0],e[1]-t[1])}});addEventListener("pointermove",n=>{let e=pi.get(n.pointerId);if(!e)return;let t=Qn.getBoundingClientRect(),i=n.clientX-e[0],s=n.clientY-e[1];if(xl+=Math.abs(i)+Math.abs(s),pi.set(n.pointerId,[n.clientX,n.clientY]),pi.size===2){let[r,a]=[...pi.values()],o=Math.hypot(r[0]-a[0],r[1]-a[1]);Jr&&vl(Jr/o,(r[0]+a[0])/2-t.left,(r[1]+a[1])/2-t.top),Jr=o}else if(xl>5){let r=Math.max(wt[2]/t.width,wt[3]/t.height);wt[0]-=i*r,wt[1]-=s*r,_l()}});for(let n of["pointerup","pointercancel"])addEventListener(n,e=>{pi.delete(e.pointerId),Jr=0});var ff=n=>{let e=n.target.closest?.("[data-home],[data-go],[data-place]");return e?(e.dataset.home?Zr(`${we.wing}/${we.level}/${e.dataset.home}`):e.dataset.go?Zr(e.dataset.go):e.dataset.place==="club"?Zr("club"):pf(e.dataset.place),!0):!1};Qn.addEventListener("click",n=>{xl<6&&ff(n)});Qn.addEventListener("keydown",n=>{(n.key==="Enter"||n.key===" ")&&ff(n)&&n.preventDefault()});function pf(n){document.querySelectorAll(".sel").forEach(i=>i.classList.remove("sel"));let e=Ne("panel").querySelector(`[data-place="${n}"]`),t=Qn.querySelector(`[data-place="${n}"]`);e?.classList.add("sel"),t?.classList.add("sel"),e?.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}var mf=n=>{let e=n.target.closest("tr[data-place]");e&&(e.dataset.place==="club"?Zr("club"):pf(e.dataset.place))};Ne("panel").addEventListener("click",mf);Ne("panel").addEventListener("keydown",n=>{n.key==="Enter"&&mf(n)});var df=(n,e)=>{let t=CSS.escape(n);document.querySelectorAll(`.svg [data-room="${t}"], .svg [data-home="${t}"], .panel tr[data-room="${t}"], .panel a[data-home="${t}"]`).forEach(i=>i.classList.toggle("hot",e))};for(let n of[Ne("panel"),Qn])n.addEventListener("pointerover",e=>{let t=e.target.closest("[data-room],[data-home]");t&&df(t.dataset.room??t.dataset.home,!0)}),n.addEventListener("pointerout",e=>{let t=e.target.closest("[data-room],[data-home]");t&&df(t.dataset.room??t.dataset.home,!1)});var Kr=(n,e)=>{let t=Ne("tip");if(t.hidden=!n,!n)return;t.textContent!==n&&(t.textContent=n);let i=Math.min(innerWidth-t.offsetWidth-12,e.clientX+16),s=e.clientY+22+t.offsetHeight>innerHeight?e.clientY-t.offsetHeight-12:e.clientY+18;t.style.transform=`translate(${i}px,${s}px)`};Qn.addEventListener("pointermove",n=>{n.pointerType!=="touch"&&Kr(pi.size?"":n.target.closest("[data-tip]")?.dataset.tip,n)});Qn.addEventListener("pointerleave",()=>Kr());function Mh(){let n={site:["dims","structure"],base:["dims","structure","fire"],floor:["furniture","dims","structure","services","fire"],home:["furniture","dims","structure","services"],club:["furniture","dims","services"],section:["dims"]}[we.view];Ne("layers").hidden=mi==="3d",Ne("layers").innerHTML=xh.filter(e=>n.includes(e[0])).map(([e,t])=>`<button data-l="${e}" aria-pressed="${qr.has(e)}">${we.view==="site"&&e==="structure"?"Basement outline":t}</button>`).join(""),xh.forEach(([e])=>Ne("svg").classList.toggle("no-"+e,!qr.has(e)))}Ne("layers").onclick=n=>{let e=n.target.dataset.l;e&&(qr.has(e)?qr.delete(e):qr.add(e),Mh(),Ne("layers").querySelector(`[data-l="${e}"]`)?.focus())};async function Ml(n){if(mi=n?"3d":"plan",Ne("mPlan").setAttribute("aria-pressed",!n),Ne("m3d").setAttribute("aria-pressed",n),Ne("svg").hidden=n,Ne("three").hidden=!n,!n&&fi&&yl(),Mh(),yh(),Kr(),!n){An?.stop();return}if(!An&&!_h){_h=!0,Ne("hint").textContent="Building the model from the plans\u2026",await new Promise(e=>setTimeout(e,30));try{An=(await Promise.resolve().then(()=>(hf(),cf))).create(Ne("three"),{onPick:Zr,onHover:Kr})}catch(e){console.warn("3D is not available",e),mi="plan",Ml(!1),Ne("hint").textContent="This device cannot show the 3D model. The drawings work in full.",Ne("m3d").disabled=!0;return}_h=!1}An&&mi==="3d"&&(An.start(),An.show(we),yh())}Ne("mPlan").onclick=()=>Ml(!1);Ne("m3d").onclick=()=>Ml(!0);function yh(){Ne("hint").textContent=mi==="3d"?(innerWidth<=960?"Paper model of the plans. Drag to turn":"Paper model made from the plans. Real materials come in step 2. Drag to turn, scroll to zoom")+(we.view==="site"||we.view==="section"?", click any floor to pull it out.":we.view==="floor"&&we.level!=="G"?", click a home to open it.":"."):{site:"Click a wing or any place. Scroll to zoom, drag to move.",floor:we.level==="G"?"Point at anything to read its size.":"Click a home to open it.",home:"Point at any door, window or furniture to read its size.",base:"Point at a bay or room to read its size.",club:"Point at any room to read its size.",section:"Click any floor to open its plan."}[we.view]}Ne("zin").onclick=()=>mi==="3d"?An?.zoom(.8):vl(.7);Ne("zout").onclick=()=>mi==="3d"?An?.zoom(1.25):vl(1.43);Ne("zfit").onclick=()=>{mi==="3d"?(An?.reset(),An?.show(we)):yl()};Ne("full").onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();Ne("openTower").onclick=()=>{let n=document.body.classList.toggle("tower-open");Ne("openTower").setAttribute("aria-expanded",n)};function gf(){we=qx();let n=we.wing&&"Wing "+we.wing,e=we.view==="home"?`${we.wing}/${we.level}`:we.view==="floor"?`${we.wing}/${we.level}`:we.level??we.view;document.querySelectorAll(".tower [data-k]").forEach(i=>i.dataset.k===e?i.setAttribute("aria-current","page"):i.removeAttribute("aria-current")),document.body.classList.remove("tower-open"),Ne("openTower").setAttribute("aria-expanded",!1);let t={site:"Site plan",base:ji(we.level??"G"),floor:`${n}, ${ji(we.level).toLowerCase()}`,home:we.home&&`Home ${we.home.no}, ${we.home.u.bhk} BHK`,club:"Clubhouse",section:"Side cut and heights"}[we.view];Ne("title").textContent=t,document.title=t+" | Dvaya Residences plans",Ne("crumbs").innerHTML=we.view==="site"?"<span>Whole society</span>":['<a href="#site">Site</a>',...we.view==="home"?[`<a href="#${we.wing}/${we.level}">${n}, ${ji(we.level).toLowerCase()}</a>`]:[],`<span>${we.view==="home"?we.home.no:we.view==="floor"?n:t}</span>`].join('<span aria-hidden="true">/</span>'),fi=ey(),Ne("svg").innerHTML=fi.svg,yl(),Mh(),Jx(),yh(),Kr(),mi==="3d"&&An?.show(we)}Zx();new ResizeObserver(()=>{fi&&!Ne("svg").hidden&&yl()}).observe(Ne("svg"));addEventListener("hashchange",gf);gf();!0;window.ready=!0;window.__plans={set3d:Ml,get three(){return An}};
