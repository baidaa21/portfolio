# Portfolio ko Hostinger / cPanel par live karna

Site ek **Node.js app** hai (Next.js). Is liye sirf woh hosting chalegi jis mein **Node.js** ka option ho.
Upload ke liye do zip tayyar hain, `deploy` folder mein:

| File | Kis ke liye |
|---|---|
| `deploy/ubair-portfolio-source.zip` | **Hostinger hPanel → Node.js Apps** (Hostinger khud install aur build karta hai) |
| `deploy/ubair-portfolio-cpanel.zip` | **cPanel → Setup Node.js App** (pehle se build kiya hua, sirf chalana hai) |

> Dono zip mein password **nahi** hai, aur purani inquiries bhi nahi. Password hosting panel mein daalna hai (neeche Step 3).

---

## Step 0: Pehle ye check karein

1. **Plan:** Hostinger mein Node.js apps **Business** aur **Cloud** plans par milti hain. Agar aap ka plan *Single* ya *Premium* hai to hPanel mein "Node.js" ka option nahi hoga. Phir plan upgrade karna hoga ya VPS lena hoga.
   cPanel hosting mein **"Setup Node.js App"** ka icon hona chahiye (Software section mein).
2. **Domain:** mujhe apna domain bata dein, jaise `ubairjaved.com`. Site ke Google links (SEO) usi par set hote hain. Main naya zip bana dunga.
3. **SSL (https):** hPanel ya cPanel mein **free SSL zaroor on karein**. Admin login sirf `https://` par kaam karta hai, ye security ki wajah se hai.

---

## Option A: Hostinger hPanel (Node.js Apps)

1. hPanel kholein → **Websites** → **Add Website** → **Node.js Apps** select karein.
2. **Upload** ka option chunein aur `deploy/ubair-portfolio-source.zip` upload karein.
3. Settings (Hostinger ye zyada tar khud pehchan leta hai):
   - Framework: **Next.js**
   - Node version: **20** ya **22**
   - Build command: `npm run build`
   - Start command: `npm start`
4. **Environment variables** mein Step 3 wali values daalein.
5. **Deploy** dabayein. Build mein 2–5 minute lagte hain.
6. Apna domain is app se connect karein aur SSL on karein.

## Option B: cPanel (Setup Node.js App)

1. cPanel → **File Manager** → apne home folder mein ek naya folder banayein, jaise `portfolio`.
   (`public_html` ke **andar nahi**.)
2. Us folder mein `deploy/ubair-portfolio-cpanel.zip` upload karein → zip par right-click → **Extract**.
3. cPanel → **Setup Node.js App** → **Create Application**:
   - Node.js version: **20 ya us se naya**
   - Application mode: **Production**
   - Application root: `portfolio`
   - Application URL: apna domain
   - Application startup file: `server.js`
4. Neeche **Environment variables** mein Step 3 wali values daalein.
5. **Create** / **Save** → phir **Restart** dabayein.

---

## Step 3: Environment variables (dono options mein)

| Naam | Value |
|---|---|
| `ADMIN_PASSWORD` | aap ka admin password (khud ka mazboot password rakhein) |
| `ADMIN_SESSION_SECRET` | `site/.env.local` file mein `ADMIN_SESSION_SECRET=` ke aage wali lambi line copy karein |
| `INQUIRIES_DIR` | app ke **bahar** ek folder, jaise `/home/AAPKA_USERNAME/portfolio-inquiries` |
| `NODE_ENV` | `production` |

`INQUIRIES_DIR` zaroor dein. Is se jab bhi naya version upload karenge, purani inquiries mehfooz rahengi.

---

## Live hone ke baad check karein

1. `https://aapka-domain.com` khul raha hai?
2. **Contact** page se ek test message bhejein.
3. `https://aapka-domain.com/admin` → password se login → test message nazar aaye.
4. Test message delete kar dein.

## Naya version upload karna (baad mein)

Site mein kuch badalna ho to mujhe bata dein. Main naye zip bana dunga (ya khud: `site` folder mein `npm run package`).
Phir wahi zip upload kar ke purani files replace karein aur app **Restart** karein.
Inquiries `INQUIRIES_DIR` wale folder mein hain, is liye wo delete nahi hongi.

## Masla aaye to

- **Site nahi khul rahi / 503:** Node version 20+ hai? Startup file `server.js` hai (cPanel)? App ko Restart karein.
- **Admin login ke baad wapas login page aa jata hai:** SSL on nahi hai. Site `https://` se kholein.
- **"ADMIN_SESSION_SECRET is missing":** Step 3 ke variables daal kar Restart karein.
- Error ka screenshot mujhe bhej dein, main bata dunga.
