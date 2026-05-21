import { prisma } from "./lib/prisma";

async function main() {
    const task = await prisma.task.create({
        data: {
            title: "Ny uppgift",
            order: 1,
            date: "2018-04-02T12:13:46Z",
            content: "Skapa en låt i Ableton",
            categories: {
                create: {
                    name: "Musik"
                }
            }
        },
        include: {
            categories: true
        }
    })
    console.log("Created task: ", task)

    const allTasks = await prisma.task.findMany({
        include: {
            categories: true
        }
    })
    console.log("All tasks: ", JSON.stringify(allTasks, null, 2))
}

main().then(async () => { await prisma.$disconnect(); }).catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1) })