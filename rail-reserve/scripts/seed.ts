import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();


async function main(){
await prisma.station.createMany({data:[
{ code: 'NDLS', name: 'New Delhi', city: 'New Delhi' },
{ code: 'BCT', name: 'Mumbai Central', city: 'Mumbai' },
{ code: 'HWH', name: 'Howrah', city: 'Kolkata' }
]});


const train = await prisma.train.create({data:{number:'12345', name:'Super Express', capacity:200}});


const [ndls, bct] = await prisma.station.findMany({where:{code:{in:['NDLS','BCT']}}});


await prisma.journey.create({data:{
trainId: train.id,
fromId: ndls?ndls.id:0,
toId: bct?bct.id:0,
departure: new Date('2025-11-10T08:00:00.000Z'),
arrival: new Date('2025-11-10T20:00:00.000Z'),
price: 750.0
}});
}


main().catch(e=>{
    // console.error(e);process.exit(1)
}
).finally(()=>prisma.$disconnect());