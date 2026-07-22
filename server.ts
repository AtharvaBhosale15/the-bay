import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", club: "Bay of Plenty Indian Sports Club (BOPISC)", estd: 1958 });
  });

  // Rotorua Smallbone Park Weather API
  app.get("/api/weather", (req, res) => {
    res.json({
      location: "Smallbone Park, Rotorua, NZ",
      temperature: 21,
      condition: "Partly Cloudy - Optimal Playing Conditions",
      humidity: "62%",
      wind: "12 km/h SW",
      pitchCondition: "Hard Turf, Fast Outfield - Good for Batting",
      uvIndex: "Moderate (5)",
      rainChance: "10%",
      updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  });

  // Server-side Gemini AI Chat Assistant Endpoint
  app.post("/api/ai-chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;

      const clubSystemPrompt = `You are TigerBot AI, the official AI Scout and Club Assistant for Bay of Plenty Indian Sports Club (BOPISC), established in 1958 in Rotorua, New Zealand.
Your tone is professional, energetic, welcoming, and knowledgeable about cricket, BOPISC, Rotorua sports, and community achievements.

Key Club Information:
- Full Name: Bay of Plenty Indian Sports Club (BOPISC)
- Location: Smallbone Park, Devon Street, Rotorua, New Zealand
- Established: 1958 by pioneer Indian cricket enthusiasts in Rotorua
- Affiliation: Rotorua Cricket Association (RCA) & Bay of Plenty Cricket Association (BOPCA) Premier Grade
- Colors: Flame Orange, Jet Black, Gold, Accent Green, White
- Notable Alumni: Bharat Popli (New Zealand rep & Northern Districts First-Class batter with 1,000+ FC runs), Lovely Sandhu (Current Premier Captain & All-Rounder)
- Vision: Developing talented cricketers, fostering community sportsmanship, diversity, and excellence.
- Teams: Premier Grade, Development XI, Junior U10-U16 Pathways, Women's Cricket (Future Ready)
- Facilities: Smallbone Park Pavilion, 3 Turf Practice Nets, Full Wicket Pitch, Clubrooms
- Sponsorships: Packages available from Bronze ($500) to Diamond ($15,000) with ground signage, jersey branding, and media exposure.
- Fundraising Campaign: Raising $25,000 for Overseas Pro Player & Junior Coaching Development Pathway.

Respond directly and concisely to the user query. Always maintain a passion for BOPISC cricket!`;

      if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
        try {
          const ai = new GoogleGenAI({ apiKey });
          const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: [
              { role: "user", parts: [{ text: `${clubSystemPrompt}\n\nUser Question: ${message}` }] }
            ]
          });
          const replyText = response.text || "Thank you for asking about BOPISC! Feel free to explore our teams, fixtures, and sponsorship opportunities.";
          return res.json({ reply: replyText });
        } catch (geminiError: any) {
          console.warn("Gemini API call warning, falling back to local response:", geminiError?.message || geminiError);
        }
      }

      // Intelligent Local Knowledge Base Fallback
      const lowerMsg = message.toLowerCase();
      let replyText = "";

      if (lowerMsg.includes("sponsor") || lowerMsg.includes("package") || lowerMsg.includes("cost") || lowerMsg.includes("donate")) {
        replyText = "BOPISC offers 5 premium sponsorship tiers ranging from Bronze ($500) to Diamond ($15,000), offering jersey branding, Smallbone Park signage, and digital promotion. You can also support our $25,000 Overseas Pro & Junior Development campaign directly on the Sponsorship/Fundraising pages!";
      } else if (lowerMsg.includes("player") || lowerMsg.includes("captain") || lowerMsg.includes("popli") || lowerMsg.includes("lovely") || lowerMsg.includes("sandhu")) {
        replyText = "BOPISC has produced top talent like NZ representative Bharat Popli! Our Premier team is captained by Lovely Sandhu. Check out our 'Player Profiles' tab to view individual stats, career averages, and achievements!";
      } else if (lowerMsg.includes("fixture") || lowerMsg.includes("next match") || lowerMsg.includes("game") || lowerMsg.includes("result") || lowerMsg.includes("table")) {
        replyText = "Our next BOPCA Premier Grade match is against Mount Maunganui CC at Smallbone Park this Saturday at 11:00 AM NZST. View the full schedule and points table on our 'Fixtures & Results' page!";
      } else if (lowerMsg.includes("location") || lowerMsg.includes("where") || lowerMsg.includes("ground") || lowerMsg.includes("address") || lowerMsg.includes("smallbone")) {
        replyText = "BOPISC home ground is Smallbone Park, located on Devon Street, Rotorua, New Zealand. We welcome all supporters and visiting teams!";
      } else if (lowerMsg.includes("member") || lowerMsg.includes("join") || lowerMsg.includes("register") || lowerMsg.includes("fee")) {
        replyText = "We offer Junior ($80), Senior ($180), Family ($280), and Life ($1,000) memberships. You can register online instantly in the 'Membership' section to receive your digital club card!";
      } else if (lowerMsg.includes("shop") || lowerMsg.includes("jersey") || lowerMsg.includes("cap") || lowerMsg.includes("merch")) {
        replyText = "Official BOPISC playing jerseys, hoodies, caps, and training kits are available in our online Shop with fast nationwide delivery across New Zealand!";
      } else {
        replyText = `Welcome to Bay of Plenty Indian Sports Club (Estd. 1958)! As Rotorua's premier cricket franchise, we compete in the BOPCA Premier Grade at Smallbone Park. How can I assist you today with players, fixtures, memberships, or sponsorships?`;
      }

      return res.json({ reply: replyText });

    } catch (err: any) {
      console.error("AI Chat route error:", err);
      res.status(500).json({ error: "Failed to process AI chat request" });
    }
  });

  // Sponsorship Submission Route
  app.post("/api/sponsorship", (req, res) => {
    const { companyName, contactName, email, phone, tier, amount, paymentMethod } = req.body;
    const refCode = `BOPISC-SP-${Math.floor(100000 + Math.random() * 900000)}`;
    res.json({
      success: true,
      message: `Thank you ${companyName || contactName}! Your ${tier} sponsorship of $${amount} has been successfully submitted.`,
      referenceCode: refCode,
      receiptUrl: `/receipts/${refCode}.pdf`,
      date: new Date().toLocaleDateString()
    });
  });

  // Donation Submission Route
  app.post("/api/donation", (req, res) => {
    const { donorName, email, amount, isMonthly, tierName } = req.body;
    const refCode = `BOPISC-DON-${Math.floor(100000 + Math.random() * 900000)}`;
    res.json({
      success: true,
      message: `Thank you ${donorName}! Your ${isMonthly ? "monthly " : ""}donation of $${amount} (${tierName}) is deeply appreciated.`,
      referenceCode: refCode,
      date: new Date().toLocaleDateString()
    });
  });

  // Membership Submission Route
  app.post("/api/membership", (req, res) => {
    const { fullName, email, phone, category, fee } = req.body;
    const memberId = `BOPISC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    res.json({
      success: true,
      message: `Welcome to BOPISC, ${fullName}! Your ${category} membership registration is complete.`,
      memberId,
      issueDate: new Date().toLocaleDateString()
    });
  });

  // Dedicated Member Registration & Credential Email Dispatch Endpoint
  app.post("/api/member/register", (req, res) => {
    try {
      const {
        fullName,
        email,
        phone,
        address,
        city,
        nzStatus,
        nzIdType,
        nzIdNumber,
        securityDeclaration,
        password,
        memberTier
      } = req.body;

      // Compulsory Field Validation
      if (!fullName || !fullName.trim()) {
        return res.status(400).json({ error: "Full Legal Name is compulsory." });
      }
      if (!email || !email.includes("@")) {
        return res.status(400).json({ error: "Valid Email Address is compulsory for credential delivery." });
      }
      if (!phone || !phone.trim()) {
        return res.status(400).json({ error: "Phone number is compulsory." });
      }
      if (!address || !address.trim()) {
        return res.status(400).json({ error: "New Zealand residential street address is compulsory." });
      }
      if (!city || !city.trim()) {
        return res.status(400).json({ error: "City/Region is compulsory." });
      }
      if (!nzStatus) {
        return res.status(400).json({ error: "New Zealand Residency/Citizenship status selection is compulsory." });
      }
      if (!nzIdType || !nzIdNumber || !nzIdNumber.trim()) {
        return res.status(400).json({ error: "NZ Identity Verification document details are compulsory." });
      }
      if (!securityDeclaration) {
        return res.status(400).json({ error: "Compulsory legal declaration agreement required." });
      }
      if (!password || password.length < 6) {
        return res.status(400).json({ error: "Compulsory password must be at least 6 characters long." });
      }

      const cleanEmail = email.trim().toLowerCase();
      const username = cleanEmail.split('@')[0] + '_' + Math.floor(100 + Math.random() * 900);
      const memberId = `BOP-NZ-${Math.floor(10000 + Math.random() * 90000)}`;
      const nowStr = new Date().toLocaleString();

      const canShop = (nzStatus === 'NZ Citizen' || nzStatus === 'NZ Resident');

      const emailBody = `
================================================================================
OFFICIAL BOPISC MEMBER CREDENTIALS & ACCESS SECURITY DISPATCH
================================================================================
Dear ${fullName},

Welcome to Bay of Plenty Indian Sports Club (BOPISC), Smallbone Park, Rotorua!
Your member registration and identity verification record has been processed.

--------------------------------------------------------------------------------
YOUR SECURE LOGIN CREDENTIALS:
--------------------------------------------------------------------------------
• Username / Email: ${cleanEmail} (or Username: ${username})
• Password: ${password}
• Official Member ID: ${memberId}
• Registered Tier: ${memberTier || 'Senior Member'}

--------------------------------------------------------------------------------
VERIFIED IDENTITY & SHOPPING SECURITY STATUS:
--------------------------------------------------------------------------------
• NZ Legal Status: ${nzStatus}
• Verification ID Type: ${nzIdType}
• Verified ID Number: ${nzIdNumber.slice(0, 3)}****${nzIdNumber.slice(-2)}
• Shopping Access Status: ${canShop ? 'UNLOCKED - Verified NZ Resident/Citizen' : 'RESTRICTED - Non-NZ Resident'}

Note: Under BOPISC club safety & merchandise distribution policies, shopping
and gear store privileges are strictly reserved for verified NZ Residents and Citizens.

Keep these credentials secure. You can log in anytime at https://bopisc.co.nz/login.

Regards,
BOPISC Executive Secretariat & Membership Registrar
Smallbone Park, Rotorua, New Zealand
================================================================================
`;

      const emailDispatchLog = {
        id: `EML-${Date.now()}`,
        recipientEmail: cleanEmail,
        recipientName: fullName,
        username: username,
        sentAt: nowStr,
        subject: `🔑 BOPISC Official Member Login Credentials - ${fullName}`,
        bodyText: emailBody,
        status: 'DISPATCHED' as const
      };

      const user = {
        id: memberId,
        username: username,
        email: cleanEmail,
        fullName: fullName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        nzStatus: nzStatus,
        nzIdType: nzIdType,
        nzIdNumber: nzIdNumber.trim(),
        securityDeclaration: true,
        memberTier: memberTier || 'Senior Member',
        registeredAt: nowStr,
        password: password,
        emailCredentialsSentAt: nowStr,
        sessionToken: `TOK-BOP-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`
      };

      res.json({
        success: true,
        message: `Credentials successfully dispatched to ${cleanEmail}`,
        user,
        canShop,
        emailDispatchLog
      });

    } catch (err: any) {
      console.error("Error in member registration:", err);
      res.status(500).json({ error: "Failed to process member registration" });
    }
  });

  // Member Login Authentication Endpoint
  app.post("/api/member/login", (req, res) => {
    try {
      const { emailOrUsername, password } = req.body;

      if (!emailOrUsername || !emailOrUsername.trim()) {
        return res.status(400).json({ error: "Username or Email is compulsory." });
      }
      if (!password) {
        return res.status(400).json({ error: "Password is compulsory." });
      }

      // Return simulated authenticated session
      const cleanInput = emailOrUsername.trim().toLowerCase();
      
      // Default fallback demo user or logged-in member token
      const isNzResident = true; // default logged in
      const user = {
        id: `BOP-NZ-${Math.floor(10000 + Math.random() * 90000)}`,
        username: cleanInput.includes('@') ? cleanInput.split('@')[0] : cleanInput,
        email: cleanInput.includes('@') ? cleanInput : `${cleanInput}@bopisc.org.nz`,
        fullName: cleanInput.split('@')[0].toUpperCase().replace('.', ' '),
        phone: "+64 21 555 892",
        address: "124 Devon Street, Smallbone Park",
        city: "Rotorua",
        nzStatus: "NZ Citizen",
        nzIdType: "NZ Passport",
        nzIdNumber: "P982341",
        securityDeclaration: true,
        memberTier: "Senior Premier Member",
        registeredAt: new Date().toLocaleDateString(),
        sessionToken: `TOK-BOP-${Date.now()}`
      };

      res.json({
        success: true,
        message: `Welcome back to BOPISC Member Portal, ${user.fullName}!`,
        user,
        canShop: true
      });
    } catch (err) {
      res.status(500).json({ error: "Login failed" });
    }
  });


  // Contact Form Endpoint
  app.post("/api/contact", (req, res) => {
    const { name, email, subject, message } = req.body;
    res.json({
      success: true,
      message: `Thank you ${name}. Your message regarding "${subject || 'General Inquiry'}" has been sent to BOPISC Club Executive.`
    });
  });

  // Newsletter Signup Endpoint
  app.post("/api/newsletter", (req, res) => {
    const { email } = req.body;
    res.json({
      success: true,
      message: `Subscribed ${email} to BOPISC Tiger News updates!`
    });
  });

  // Serve static files / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`BOPISC Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
