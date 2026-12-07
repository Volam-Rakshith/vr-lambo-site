export type Vehicle={name:string, category:string, period:string, engine:string, note:string, model?:string};
export const vehicles:Vehicle[]=[
{name:'Revuelto',category:'Modern',period:'2023 — present',engine:'V12 hybrid',note:'The first Lamborghini HPEV: a naturally aspirated V12 paired with three electric motors.',model:'models/revuelto.glb'},
...(['350 GT','Miura','Espada','Jarama','Urraco','Countach','Jalpa','LM002','Diablo','Murciélago','Gallardo','Reventón'].map(name=>({name,category:'Heritage',period:'Archive',engine:'—',note:'A chapter in the Lamborghini archive. 3D asset awaiting acquisition.'}))),
...(['Aventador','Huracán','Sián FKP 37','Centenario','Veneno','Sesto Elemento','Essenza SCV12','SC18 Alston','Countach LPI 800-4','Temerario','Fenomeno'].map(name=>({name,category:'Modern',period:'Archive',engine:'—',note:'A chapter in the Lamborghini archive. 3D asset awaiting acquisition.'}))),
...(['Urus','Urus S','Urus Performante','Urus SE'].map(name=>({name,category:'SUV',period:'Archive',engine:'—',note:'A chapter in the Lamborghini archive. 3D asset awaiting acquisition.'})))];
export const colors=[['Arancio',' #d65b1f'],['Giallo','#e7c24d'],['Verde','#83a854'],['Rosso','#ae2621'],['Bianco','#e2e3db'],['Argento','#9a9e9d'],['Nero','#191a1a'],['Grigio','#505250'],['Bronzo','#8a6343'],['Oro','#b49143'],['Black gloss','#080909']];
