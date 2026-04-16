// ייבוא של Prisma Client כדי שנוכל לתקשר עם מסד הנתונים
const { PrismaClient } = require('@prisma/client');//ספריה שדרכה אפשר לבצע פעולות
const prisma = new PrismaClient();//זה המחשיר שעובד בפועל על הספריה של הפעולות

/**
 * פונקציית joinGame - אחראית לרשום משתמש למשחק קיים
 * @param {number} userId - מזהה המשתמש
 * @param {number} gameId - מזהה המשחק
 */
async function joinGame(userId, gameId) {
  
  // א. שליפת נתוני המשחק מהמסד
  // אנחנו משתמשים ב-findUnique כדי למצוא משחק ספציפי לפי ID
  // ה-include מאפשר לנו להביא גם את רשימת המשתתפים שכבר רשומים 
  const game = await prisma.game.findUnique({
    where: { id: gameId },
    include: { participants: true }
  });

  // ב. בדיקה: האם המשחק בכלל קיים? [cite: 20]
  if (!game) {
    throw new Error("Game not found");
  }

  // ג. בדיקה: האם הסטטוס הוא Waiting? 
  // המשימה דורשת שניתן יהיה להצטרף רק אם המשחק במצב המתנה 
  if (game.status !== 'Waiting') {
    throw new Error("Cannot join: Game has already started or finished");
  }

  // ד. בדיקה: האם המשתמש כבר רשום למשחק הזה? [cite: 21]
  // אנחנו עוברים על מערך המשתתפים ובודקים אם ה-userId שלנו כבר מופיע שם
  const isAlreadyRegistered = game.participants.some(p => p.userId === userId);
  if (isAlreadyRegistered) {
    throw new Error("User is already registered for this game");
  }

  // ה. ביצוע הרישום בפועל [cite: 22]
  // יצירת רשומה חדשה בטבלת GameParticipant עם תפקיד 'Player' [cite: 16]
  const participant = await prisma.gameParticipant.create({
    data: {
      userId: userId,
      gameId: gameId,
      role: 'Player'
    }
  });

  return participant;
}

// ייצוא הפונקציה כדי שנוכל להשתמש בה בקבצים אחרים (כמו main.js)
module.exports = { joinGame };