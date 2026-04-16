# מאיפה להתחיל? קח סביבה מוכנה שיש בה כבר Node.js מותקן
FROM node:22

# צור תיקייה בתוך ה"מכולה" שבה ישב הקוד שלנו
WORKDIR /app

# תעתיק את הקובץ שמפרט אילו ספריות (כמו Prisma) האפליקציה צריכה
COPY package*.json ./

# הגדרה שתעזור לעקוף בעיות תעודת אבטחה בגלל הסינון
ENV NODE_TLS_REJECT_UNAUTHORIZED=0

# תתקין את כל הספריות האלו בתוך המכולה
RUN npm install

# תעתיק את כל שאר הקבצים שלך (main.js, game.service.js וכו') פנימה
COPY . .

# תכין את Prisma לעבודה (יצירת ה-Client שהסברנו קודם)
RUN npx prisma generate

# מה להריץ כשהמכולה נדלקת? את הקובץ הראשי שלנו
CMD ["node", "main.js"]