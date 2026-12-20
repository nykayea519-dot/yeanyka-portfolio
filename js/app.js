// ---- Your content lives here. Edit it, save, and redeploy. ----
const PROFILE = {
  name: "Yea Nyka",
  title: "Business Analyst-QA",
  summary:
    "IT student at the Royal University of Phnom Penh with hands-on internship experience at Forte Insurance in system testing, quality checking and technical documentation. Detail-oriented and analytical, and I communicate clearly in English and Khmer.",
  about:
    "I am an IT student at the Royal University of Phnom Penh. Alongside my degree, I have studied web development at ETECT and general English at CAM-ASEAN English Language Institute, building skills in HTML, CSS, JavaScript, Java and C#. Through my studies and internships, I have gained hands-on experience in system testing, quality checking and technical documentation. I am detail-oriented, with strong analytical thinking and problem-solving skills, and I enjoy learning new technologies and turning what I learn into practical work. I communicate clearly in English and Khmer, and I am looking for an opportunity to grow as a Business Analyst and QA professional.",
  email: "nyka@gmail.com",
  phone: "012123456",
  location: "Street 138,Teuk Thla ,Sen Sok, Phnom Penh",
  languages: [
    { name: "Khmer", level: "Native" },
    { name: "English", level: "Advanced" },
  ],
  skills: [
    {
      title: "Testing",
      items: [
        "Manual & functional testing",
        "Regression & UAT testing",
        "Test documentation & reporting",
      ],
    },
    { title: "Tools", items: ["Word", "Excel", "PowerPoint", "Postman"] },
    {
      title: "Technical",
      items: ["HTML", "CSS", "JavaScript", "Java", "Csharp"],
    },
    {
      title: "Working style",
      items: [
        "Attention to detail",
        "Problem solving",
        "Communication & teamwork",
        "Time management",
      ],
    },
    {
      title: "Analysis & documentation",
      items: [
        "Requirements gathering",
        "Test case writing",
        "Defect reporting",
        "Project status reports",
      ],
    },
    {
      title: "Tracking & collaboration",
      items: ["Jira", "Trello", "Google Sheets", "Microsoft Teams"],
    },
  ],

  education: [
    {
      school: "Royal University of Phnom Penh",
      program: "Information Technology",
      period: "2025 – Present",
    },
    {
      school: "High School Diploma",
      program: "Overall Grade A",
      period: "Graduated 2024",
    },
    {
      school: "CAM-ASEAN English Language Institute",
      program: "General English",
      period: "2025 – 2026",
    },
    {
      school: "ETECT",
      program: "Web Development",
      period: "2025 – 2026",
    },
  ],
  experience: [
    {
      role: "IT Intern (PM / BA Support)",
      company: "Forte Insurance",
      period: "Feb 2026 – Jul 2026",
      points: [
        "Created test cases and ran testing to verify system functionality before release.",
        "Reported defects and worked with developers to confirm fixes.",
        "Performed functional, regression, and UAT testing across project features.",
        "Gathered requirements from business users and turned them into project documentation.",
        "Managed project tasks and prepared status and process documents.",
        "Supported users during UAT by explaining features, collecting feedback and following up on reported issues.",
        "Coordinated between business users and developers to clarify expected behavior and prioritize fixes.",
        "Prepared user guides and supported release readiness checks.",
      ],
    },
    {
      role: "HR Intern",
      company: "Forte Insurance",
      period: "Feb 2025 – Feb 2026",
      points: [
        "Supported recruitment and employee documentation, keeping records accurate and complete.",
        "Organized files and office documents with strong attention to detail.",
        "Assisted the HR team with daily administrative tasks across multiple deadlines.",
        "Screened job applications and helped schedule interviews with candidates.",
        "Assisted with onboarding new employees, including preparing forms and collecting required documents.",
        "Updated employee records and attendance data while maintaining confidentiality.",
        "Supported the HR team in organizing staff training sessions, including scheduling, preparing materials and tracking attendance.",
      ],
    },
  ],
  projects: [
    {
      name: "Auto Insurance Project",
      type: "Work",
      description:
        "Auto insurance portal covering new business, renewals and Click to Protect sales through ACLEDA, AMK and KBP. I tested quotations, policy and payment status, and the full flow from product selection to payment.",
    },
    {
      name: "Travel Insurance Project",
      type: "Work",
      description:
        "Travel insurance sales and policy management. I tested quotation creation, premium calculation and policy issuance.",
    },
    {
      name: "LMS Project",
      type: "Work",
      description:
        "Learning management system for Forte staff and partners. I tested course access, lesson content, user accounts and progress tracking.",
    },
    {
      name: "Personal Accident Insurance Project",
      type: "Work",
      description:
        "Personal accident insurance sales and policy management. I tested plan selection, policy issuance and certificate generation.",
    },
    {
      name: "Product Management System",
      type: "School",
      description:
        "School web project for managing product records, with features to add, view, update, delete and search products. Designed to keep product information organized and easy to find.",
    },
    {
      name: "Learning Management System",
      type: "School",
      description:
        "School web project for preparing and organizing courses so students can learn on their own, at their own pace, with easy access to lessons and learning materials.",
    },
  ],
};

// Contact form: create a free form at https://formspree.io and paste its URL here
// (looks like "https://formspree.io/f/abcdwxyz"). While empty, the form opens the visitor's email app instead.
const WEB3FORMS_KEY = "f1e6924e-f45f-47e1-b235-a505bc7027bf";

const ICONS = {
  Word: "img/docx.svg",
  Excel: "img/xlsx.svg",
  PowerPoint: "img/pptx.svg",
  HTML: "img/html.svg",
  CSS: "img/css.svg",
  JavaScript: "img/js.svg",
  Java: "img/java.svg",
  Postman: "img/postman.svg",
  Csharp: "img/csharp.svg",
};
const $ = (id) => document.getElementById(id);

function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

async function loadProfile() {
  try {
    const p = PROFILE;

    document.title = `${p.name} – ${p.title}`;
    $("name").textContent = p.name;
    $("title").textContent = p.title;
    $("summary").textContent = p.summary;
    $("aboutText").textContent = p.about;

    const row = (list, name, sub, value) => {
      const li = el("li");
      const left = el("div");
      left.append(el("strong", name));
      if (sub) left.append(el("span", sub));
      li.append(left, el("span", value, "val"));
      list.append(li);
    };
    p.education.forEach((e) =>
      row($("education"), e.school, e.program, e.period),
    );
    p.languages.forEach((l) => row($("languages"), l.name, "", l.level));
    p.skills.forEach((g) => {
      const box = el("div", "", "skill-group");
      const ul = el("ul", "", "chips");
      g.items.forEach((i) => {
        const li = el("li", i);
        if (ICONS[i]) {
          const img = new Image(20, 20);
          img.src = ICONS[i];
          img.alt = "";
          li.prepend(img);
        }
        ul.append(li);
      });
      box.append(el("h3", g.title), ul);
      $("skillGroups").append(box);
    });

    p.experience.forEach((x) => {
      const li = el("li");
      const ul = el("ul");
      x.points.forEach((pt) => ul.append(el("li", pt)));
      const open = !$("experienceList").children.length; // first entry starts open
      const btn = el("button", "", "acc");
      btn.type = "button";
      btn.setAttribute("aria-expanded", open);
      btn.append(
        el("h3", x.role),
        el("p", `${x.company} · ${x.period}`, "meta"),
      );
      const panel = el("div", "", "panel");
      panel.append(el("div", "", "panel-in"));
      panel.firstChild.append(ul);
      btn.addEventListener("click", () => {
        btn.setAttribute(
          "aria-expanded",
          btn.getAttribute("aria-expanded") !== "true",
        );
      });
      li.append(btn, panel);
      $("experienceList").append(li);
    });

    p.projects.forEach((pr) => {
      const li = el("li");
      li.append(
        el("em", pr.type, "tag"),
        el("strong", pr.name),
        el("span", pr.description),
      );
      $("projectList").append(li);
    });

    $("contactInfo").textContent = `${p.email} · ${p.phone} · ${p.location}`;
  } catch {
    $("summary").textContent =
      "Could not load profile data. Please refresh the page.";
  }
}

// Highlight the nav link for the section in view
function watchSections() {
  const links = [...document.querySelectorAll(".nav a")];
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((a) =>
            a.classList.toggle(
              "active",
              a.getAttribute("href") === "#" + en.target.id,
            ),
          );
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );
  document.querySelectorAll("main section").forEach((s) => io.observe(s));
}

$("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const status = $("formStatus");
  const f = e.target;
  const body = {
    name: f.name.value,
    email: f.email.value,
    message: f.message.value,
  };
  status.className = "";
  status.textContent = "Sending…";
  const sub = f.querySelector("button[type=submit]");
  sub.disabled = true;
  try {
    const msg = (body.message || "").trim();
    if (!body.name.trim() || !msg)
      throw new Error("Enter your name and a message.");
    if (!/^\S+@\S+\.\S+$/.test(body.email))
      throw new Error("Enter a valid email address.");
    if (msg.length > 2000)
      throw new Error("Keep your message under 2000 characters.");
    if (WEB3FORMS_KEY) {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...body,
          access_key: WEB3FORMS_KEY,
          subject: "Portfolio message from " + body.name,
        }),
      });
      const result = await res.json();
      if (!result.success)
        throw new Error(
          "Could not send your message. Email me at " + PROFILE.email + ".",
        );
    } else {
      const text = `${msg}\n\nFrom: ${body.name} (${body.email})`;
      window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent("Portfolio message from " + body.name)}&body=${encodeURIComponent(text)}`;
    }
    status.className = "ok";
    status.textContent = WEB3FORMS_KEY
      ? "Message sent. Thank you!"
      : "Opening your email app…";
    f.reset();
    sub.classList.remove("pulse");
    void sub.offsetWidth;
    sub.classList.add("pulse"); // pulse to confirm
  } catch (err) {
    status.className = "error";
    status.textContent = err.message;
  } finally {
    sub.disabled = false;
  }
});

// Mobile menu: one button expands the nav sheet; Esc, scrim or a link closes it
const menuBtn = $("menuBtn");
function setMenu(open) {
  menuBtn.setAttribute("aria-expanded", open);
  document.body.classList.toggle("menu-open", open);
}
menuBtn.addEventListener("click", () =>
  setMenu(menuBtn.getAttribute("aria-expanded") !== "true"),
);
$("scrim").addEventListener("click", () => setMenu(false));
$("nav").addEventListener(
  "click",
  (e) => e.target.closest("a") && setMenu(false),
);
document.addEventListener(
  "keydown",
  (e) => e.key === "Escape" && setMenu(false),
);

$("year").textContent = new Date().getFullYear();
loadProfile();
watchSections();

// Test card in Skills plays once when scrolled into view
(function () {
  const card = document.querySelector(".testcard");
  if (!card) return;
  const io = new IntersectionObserver(
    ([en]) => {
      if (en.isIntersecting) {
        card.classList.add("tc-go");
        io.disconnect();
      }
    },
    { threshold: 0.6 },
  );
  io.observe(card);
})();
