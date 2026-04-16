const { PrismaClient } = require('@prisma/client');//הספריה עם כל הפעולות 
const { joinGame } = require('./game.service');//מיבאת את הלוגיקה של החיבור למשחק

const prisma = new PrismaClient();//מפעיל את הפעולות

async function main() {
  try {
    // 1. התחברות למסד הנתונים [cite: 25]
    await prisma.$connect();
    console.log("Connected to database successfully");

    // 2. יצירת נתוני דמי (Seed) למטרת בדיקה 
    // יוצרים משתמש חדש
    const user = await prisma.user.create({
      data: { email: `test-${Date.now()}@example.com`, name: "Test User" }
    });

    // יוצרים משחק חדש בסטטוס Waiting
    const game = await prisma.game.create({
      data: { status: 'Waiting' }
    });

    console.log(`Created test user (ID: ${user.id}) and game (ID: ${game.id})`);

    // 3. קריאה לפונקציית ההצטרפות שיצרנו 
    await joinGame(user.id, game.id);

    // 4. הדפסת הודעת הצלחה 
    console.log("Success: User joined game");


    // --- החלק שיראה לך את התוצאות ---
    console.log("\n--- המידע שנשמר במסד הנתונים: ---");
    const allData = await prisma.gameParticipant.findMany({
      where: { gameId: game.id },
      include: {
        user: true,
        game: true
      }
    });
    
    // הדפסה יפה של התוצאה
    console.dir(allData, { depth: null });
    console.log("----------------------------------\n");

  }


   catch (error) {
    // אם משהו נכשל (למשל המשתמש כבר רשום), נדפיס את השגיאה 
    console.error("Error:", error.message);
  } finally {
    // סגירת החיבור למסד הנתונים בסיום
    await prisma.$disconnect();
  }
}

// הרצת הפונקציה הראשית
main();