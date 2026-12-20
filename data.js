// Maharashtra 3D — data layer (approximate boundary, schematic corridors, estimated blocks)
const MH_BOUNDARY = [
  [73.66,15.62],[73.45,15.85],[73.35,16.10],[73.28,16.45],[73.31,16.99],
  [73.20,17.35],[73.16,17.75],[73.12,18.10],[73.02,18.45],[72.92,18.80],
  [72.85,19.00],[72.80,19.20],[72.72,19.55],[72.68,19.95],[72.66,20.20],
  [72.95,20.45],[73.30,20.80],[73.85,21.00],[74.40,21.12],[75.00,21.30],
  [75.60,21.42],[76.20,21.52],[76.85,21.60],[77.45,21.62],[78.05,21.52],
  [78.65,21.58],[79.25,21.68],[79.90,21.58],[80.40,21.42],[80.85,21.18],
  [80.92,20.65],[80.78,20.05],[80.35,19.65],[79.95,19.35],[79.45,19.12],
  [78.95,19.20],[78.55,19.18],[78.25,18.95],[77.85,18.70],[77.45,18.42],
  [77.00,18.28],[76.55,18.05],[76.05,17.85],[75.55,17.62],[75.05,17.48],
  [74.70,17.05],[74.52,16.55],[74.28,16.18],[73.95,15.92],[73.82,15.75],
  [73.66,15.62]
];

const MH_CITIES = [
  {id:'mumbai',name:'Mumbai',region:'Mumbai Metropolitan Region',tier:'metro',lng:72.8777,lat:19.076,elev:14,blurb:'Arabian Sea coast and the tallest estimated skyline cluster in the state.'},
  {id:'thane',name:'Thane',region:'Mumbai Metropolitan Region',tier:'major',lng:72.9719,lat:19.2183,elev:10,blurb:'Satellite city on the north-eastern edge of Mumbai, by Thane Creek.'},
  {id:'pune',name:'Pune',region:'Pune Metropolitan Region',tier:'metro',lng:73.8567,lat:18.5204,elev:560,blurb:'Deccan plateau city in the Bhima valley, below the Sahyadri ghats.'},
  {id:'nagpur',name:'Nagpur',region:'Vidarbha',tier:'major',lng:79.0882,lat:21.1458,elev:310,blurb:'Vidarbha largest city and the state second capital.'},
  {id:'nashik',name:'Nashik',region:'North Maharashtra',tier:'major',lng:73.7898,lat:19.9975,elev:585,blurb:'Godavari source country, at the northern end of the Sahyadri.'},
  {id:'sambhajinagar',name:'Chhatrapati Sambhajinagar',region:'Marathwada',tier:'major',lng:75.3433,lat:19.8762,elev:570,blurb:'Marathwada main city, near the Ajanta and Ellora caves.'},
  {id:'kolhapur',name:'Kolhapur',region:'Western Maharashtra',tier:'regional',lng:74.2433,lat:16.705,elev:545,blurb:'Panchganga valley city at the foot of the ghats.'},
  {id:'solapur',name:'Solapur',region:'Solapur',tier:'regional',lng:75.9064,lat:17.6599,elev:458,blurb:'Southern Deccan textile city on the road to Hyderabad.'},
  {id:'amravati',name:'Amravati',region:'Vidarbha',tier:'regional',lng:77.2295,lat:20.9374,elev:343,blurb:'Vidarbha city below the Melghat Satpuda range.'},
  {id:'latur',name:'Latur',region:'Marathwada',tier:'regional',lng:76.56,lat:18.4088,elev:631,blurb:'Marathwada plateau city near the Karnataka border.'},
  {id:'sangli',name:'Sangli',region:'Western Maharashtra',tier:'regional',lng:74.5815,lat:16.8524,elev:515,blurb:'Krishna river city in the southern sugar belt.'},
  {id:'satara',name:'Satara',region:'Western Maharashtra',tier:'regional',lng:73.985,lat:17.68,elev:742,blurb:'Below Mahabaleshwar, high in the Sahyadri country.'},
  {id:'ahilyanagar',name:'Ahilyanagar',region:'North Maharashtra',tier:'regional',lng:74.746,lat:19.095,elev:650,blurb:'Pravara valley city on the northern Deccan plateau.'},
  {id:'jalgaon',name:'Jalgaon',region:'Khandesh',tier:'regional',lng:75.563,lat:21.01,elev:265,blurb:'Tapi valley city in Khandesh, known for bananas.'},
  {id:'akola',name:'Akola',region:'Vidarbha',tier:'regional',lng:77.008,lat:20.74,elev:302,blurb:'Vidarbha cotton-city junction on the east-west rail line.'},
  {id:'chandrapur',name:'Chandrapur',region:'Vidarbha',tier:'regional',lng:79.30,lat:19.96,elev:182,blurb:'Wardha valley coal and industry city near Tadoba forest.'},
  {id:'gondia',name:'Gondia',region:'Vidarbha',tier:'town',lng:80.22,lat:21.46,elev:265,blurb:'Rice-country junction town in eastern Vidarbha.'},
  {id:'ratnagiri',name:'Ratnagiri',region:'Konkan',tier:'town',lng:73.312,lat:16.99,elev:18,blurb:'Konkan coast port between the sea and the ghats.'},
  {id:'dhule',name:'Dhule',region:'Khandesh',tier:'regional',lng:74.78,lat:20.90,elev:269,blurb:'Panzara valley town where routes meet for Khandesh.'},
  {id:'nanded',name:'Nanded',region:'Marathwada',tier:'regional',lng:77.30,lat:19.15,elev:363,blurb:'Godavari city and Sikh pilgrimage centre in Marathwada.'}
];

const MH_RIVERS = [
  {name:'Godavari',coords:[[73.70,19.95],[74.10,19.92],[74.75,19.85],[75.35,19.55],[75.90,19.35],[76.60,19.25],[77.30,19.15],[78.00,19.05],[78.70,18.95]]},
  {name:'Krishna',coords:[[73.70,17.85],[74.00,17.45],[74.25,17.10],[74.58,16.85],[75.10,16.55],[75.90,16.55],[76.70,16.80]]},
  {name:'Bhima',coords:[[73.80,18.55],[74.35,18.45],[75.00,18.30],[75.60,18.05],[76.30,17.85]]},
  {name:'Tapi',coords:[[74.50,20.95],[75.56,21.01],[76.50,21.05],[77.40,21.10],[78.20,21.20]]},
  {name:'Wainganga',coords:[[79.50,21.55],[79.30,21.20],[79.15,20.80],[79.40,20.30],[79.80,19.80],[80.05,19.45]]},
  {name:'Koyna',coords:[[73.75,17.35],[73.85,17.05],[74.10,16.90]]}
];

const MH_HIGHWAYS = [
  {name:'NH-48 Mumbai-Pune-Kolhapur',coords:[[72.88,19.08],[72.97,19.22],[73.35,19.05],[73.86,18.52],[73.98,17.85],[74.24,16.71],[74.05,16.00],[73.85,15.80]]},
  {name:'Samruddhi Mahamarg Mumbai-Nagpur',coords:[[72.95,19.25],[73.40,19.70],[73.79,20.00],[74.60,20.05],[75.34,19.90],[76.20,20.45],[77.23,20.94],[78.20,21.10],[79.09,21.15]]},
  {name:'Mumbai-Nashik',coords:[[72.88,19.08],[72.97,19.22],[73.40,19.65],[73.79,20.00]]},
  {name:'Coastal NH-66',coords:[[72.88,19.08],[72.85,18.95],[73.10,18.20],[73.20,17.60],[73.31,16.99],[73.32,16.50],[73.55,16.00],[73.68,15.70]]},
  {name:'Pune-Solapur-Hyderabad',coords:[[73.86,18.52],[74.55,18.25],[75.35,17.95],[75.91,17.66],[76.60,17.80]]},
  {name:'Nagpur-Hyderabad',coords:[[79.09,21.15],[79.00,20.40],[78.70,19.60],[78.30,19.15]]}
];

const MH_RAILWAYS = [
  {name:'Central Railway Mumbai-Nagpur',coords:[[72.90,19.10],[73.40,19.70],[73.79,20.00],[74.78,20.90],[75.56,21.01],[77.00,21.10],[78.20,21.10],[79.09,21.15]]},
  {name:'Konkan Railway',coords:[[72.90,19.05],[73.15,18.30],[73.30,17.20],[73.45,16.40],[73.70,15.80]]},
  {name:'Pune-Solapur-Nanded',coords:[[73.86,18.52],[75.91,17.66],[76.56,18.41],[77.30,19.15]]}
];

const MH_GHATS = [
  {name:'Sahyadri crest',coords:[[73.85,15.80],[74.05,16.10],[74.10,16.60],[73.90,17.10],[73.80,17.55],[73.68,17.95],[73.72,18.40],[73.85,18.90],[73.95,19.40],[73.85,19.90],[73.95,20.35]]}
];

function mhSeededRandom(seed){
  let s = seed | 0;
  return function(){
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function mhHash(text){
  let h = 2166136261;
  for (let i=0;i<text.length;i++){ h = Math.imul(h ^ text.charCodeAt(i), 16777619); }
  return h >>> 0;
}
const MH_TIER_PARAMS = {
  metro:{radius:0.062,count:260,maxHeight:185,half:0.0032},
  major:{radius:0.045,count:175,maxHeight:95,half:0.0027},
  regional:{radius:0.034,count:105,maxHeight:48,half:0.0022},
  town:{radius:0.024,count:62,maxHeight:26,half:0.0018}
};
function mhBuildBuildings(cities){
  const features = [];
  for (const city of cities){
    const p = MH_TIER_PARAMS[city.tier];
    const rand = mhSeededRandom(mhHash(city.id));
    let made = 0, attempts = 0;
    while (made < p.count && attempts < p.count*4){
      attempts++;
      const dx = ((rand()+rand())-1)*p.radius;
      const dy = ((rand()+rand())-1)*p.radius*0.82;
      const distNorm = Math.sqrt(Math.pow(dx/p.radius,2) + Math.pow(dy/(p.radius*0.82),2));
      if (distNorm > 1.12) continue;
      const falloff = Math.exp(-distNorm*distNorm*2.1);
      const height = Math.max(18, Math.round(p.maxHeight*3*(0.14+0.86*falloff)*(0.45+rand()*0.75)));
      const half = p.half*(0.7+rand()*0.8);
      const lng = city.lng+dx, lat = city.lat+dy;
      const ring = [[lng-half,lat-half*0.78],[lng+half,lat-half*0.78],[lng+half,lat+half*0.78],[lng-half,lat+half*0.78],[lng-half,lat-half*0.78]];
      features.push({type:'Feature',geometry:{type:'Polygon',coordinates:[ring]},properties:{id:city.id+'-'+made,height:height,city:city.id}});
      made++;
    }
  }
  return {type:'FeatureCollection',features:features};
}
const MH_CLUSTER_PARAMS = {
  metro:{half:0.15,main:68000,sats:[46000,56000,38000]},
  major:{half:0.115,main:54000,sats:[36000,45000,29000]},
  regional:{half:0.09,main:46000,sats:[30000,37000,24000]},
  town:{half:0.068,main:30000,sats:[20000,24000,16000]}
};
function mhCityClusters(cities){
  const features = [];
  for (const city of cities){
    const p = MH_CLUSTER_PARAMS[city.tier] || MH_CLUSTER_PARAMS.town;
    const rand = mhSeededRandom(mhHash(city.id + "-clusters"));
    const blocks = [{dx:0,dy:0,half:p.half,height:p.main}];
    for (let i=0;i<p.sats.length;i++){
      blocks.push({
        dx: ((rand()+rand())-1)*p.half*1.35,
        dy: ((rand()+rand())-1)*p.half*1.1,
        half: p.half*(0.55+rand()*0.35),
        height: p.sats[i]
      });
    }
    blocks.forEach(function(b,bi){
      const lng = city.lng + b.dx, lat = city.lat + b.dy;
      const hh = b.half, hv = b.half*0.8;
      const ring = [[lng-hh,lat-hv],[lng+hh,lat-hv],[lng+hh,lat+hv],[lng-hh,lat+hv],[lng-hh,lat-hv]];
      features.push({type:'Feature',geometry:{type:'Polygon',coordinates:[ring]},properties:{id:city.id+'-cluster-'+bi,height:b.height,city:city.id,tier:city.tier}});
    });
  }
  return {type:'FeatureCollection',features:features};
}
function mhLineFeatures(lines){
  return {type:'FeatureCollection',features:lines.map(function(l){return {type:'Feature',geometry:{type:'LineString',coordinates:l.coords},properties:{name:l.name}};})};
}
