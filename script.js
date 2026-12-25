const projectData = {
  cyhelp: {
    kicker: "PERSONAL PROJECT · PYTHON / SQLITE",
    title: "CyHelp — Interactive CIA Triad Educator",
    intro: "A beginner-friendly command-line application that introduces core cybersecurity principles through short lessons, a knowledge check, and saved learning history.",
    blocks: [
      ["THE PROJECT", "CyHelp is an interactive terminal-based learning tool focused on the CIA Triad: confidentiality, integrity, and availability. The first version was created during the 2025 Summer Pathways program with Girls Who Code; I revisited and expanded it in 2026."],
      ["WHY I BUILT IT", "I wanted to make foundational cybersecurity ideas approachable for beginners and create a small application that turns concepts into an interactive learning experience."],
      ["OBJECTIVE", "Teach the three parts of the CIA Triad, check a learner's understanding with a four-question quiz, and preserve results so progress can be revisited."],
      ["TOOLS & TECHNOLOGIES", "Python; SQLite via sqlite3; datetime; command-line interface; parameterized SQL inserts."],
      ["WHAT I DID", "Built three CIA Triad lessons and a four-question quiz with input validation. In the expanded version, I added an interactive command-line menu, instant quiz feedback, a cybersecurity glossary, and persistent score history stored in SQLite."],
      ["SKILLS DEVELOPED", "Python programming, database integration, input validation, basic application design, cybersecurity communication, and iterative project development."],
      ["OUTCOME", "A beginner-friendly learning tool with lessons, a quiz, glossary content, instant feedback, and saved score history."],
      ["REAL-WORLD RELEVANCE", "Security awareness is an important part of reducing risk. Explaining foundational concepts clearly can help people recognize why confidentiality, integrity, and availability matter in everyday systems."],
      ["EVIDENCE", "Repository and source files; README; screenshots of the interactive menu, quiz, and score history. Add the actual links or upload screenshots before publishing."]
    ],
    evidence: ["GitHub repository — add URL", "main.py — add file or repository link", "README — add URL", "Menu screenshot — add image", "Quiz screenshot — add image", "Score history screenshot — add image"]
  },
  hardening: {
    kicker: "TEAM COURSE PROJECT · CPST 2700 · OCTOBER 2026",
    title: "Operating System Security Hardening",
    intro: "A team project applying cybersecurity fundamentals to strengthen end-user systems through controlled updates, verification, and security configuration checks.",
    blocks: [
      ["THE PROJECT", "A course project exploring how automatic updates and endpoint protections can be applied across different environments: a virtual machine, a physical PC, an Active Directory system, and an IoT device."],
      ["WHY WE DID IT", "To move beyond describing security controls in theory and practice how system hardening helps reduce exposure to common threats."],
      ["OBJECTIVE", "Use updates safely through testing, staged rollout, and rollback planning, while checking that core protections remain enabled and the system still works."],
      ["TOOLS & TECHNOLOGIES", "Windows 11 Pro (25H2), Windows Update, Microsoft Defender Antivirus, Windows Defender Firewall, BitLocker, Device Manager, Outlook, and Teams."],
      ["WHAT I DID", "On the physical, non-domain PC, I documented system configuration, update status and history, antivirus, firewall, and encryption. I also checked applications and reviewed Device Manager after updating."],
      ["SKILLS DEVELOPED", "Endpoint security verification, Windows administration fundamentals, documentation, update validation, and attention to operational impact."],
      ["OUTCOME", "The project screenshots document the PC as up to date, the firewall enabled for all three network profiles, BitLocker enabled, and applications opening after the update."],
      ["REAL-WORLD RELEVANCE", "Organizations need to patch systems without disrupting users. Verification after updates helps confirm that security controls are active and business applications continue to function."],
      ["EVIDENCE", "Figures B1–B8 from the project documentation. Add the original screenshots or report before publishing. This describes the physical, non-domain PC work I completed within the wider team project."]
    ],
    evidence: ["Figures B1–B8 — add screenshots", "Project report — add document link", "Configuration evidence — add link"]
  },
  troubleshooting: {
    kicker: "COURSE CASE STUDY · CPST 2500 · NOVEMBER 2025",
    title: "Creative Solutions IT Troubleshooting",
    intro: "A scenario-based case study that applies structured troubleshooting principles to a small graphic design firm's technology problems.",
    blocks: [
      ["THE PROJECT", "A final paper built around a fictional small graphic design firm experiencing five IT issues: a slow workstation, unstable network, printer failures, a likely browser hijacker, and Android email synchronization problems."],
      ["WHY I WROTE IT", "To apply infrastructure and troubleshooting concepts to a realistic business scenario and practice building a clear, evidence-led response to user problems."],
      ["OBJECTIVE", "Diagnose each issue and recommend short-term fixes alongside longer-term improvements to reliability, security, and support."],
      ["TOOLS & TECHNOLOGIES", "CompTIA A+ troubleshooting principles. Proposed diagnostic tools included Task Manager, Resource Monitor, Event Viewer, ping, tracert, ipconfig, router interface, printer web server, Windows Print Management, and malware scanners."],
      ["WHAT I DID", "Outlined diagnostic steps for all five problems and proposed maintenance, 3-2-1 backups, security training, asset documentation, and clear communication with users."],
      ["SKILLS DEVELOPED", "Troubleshooting methodology, diagnostic planning, networking fundamentals, security awareness, prioritization, and technical communication."],
      ["OUTCOME", "A proposed remediation plan. This was a scenario-based paper; the recommendations were not implemented on a real company network."],
      ["REAL-WORLD RELEVANCE", "Effective IT support starts with asking users questions and gathering evidence before making changes. A structured approach can reduce downtime and avoid unnecessary fixes."],
      ["EVIDENCE", "The final course paper. Add a shareable PDF or document link when ready."]
    ],
    evidence: ["Final paper — add document link"]
  },
  hackathon: {
    kicker: "OPERATION SPARK · OCTOBER 2025",
    title: "“Judgment Day: Cyber Ops” Hackathon",
    intro: "My first cybersecurity hackathon: a team-based challenge investigating vulnerable systems and uncovering clues in a simulated cyber-operations scenario.",
    blocks: [
      ["THE COMPETITION", "Operation Spark's Cybersecurity Hackathon brought together teams from New Orleans-area universities for a simulated cyber-operations challenge."],
      ["WHY I PARTICIPATED", "It was an opportunity offered to Tulane IT students to apply cybersecurity skills in a team environment and experience ethical hacking for the first time."],
      ["OBJECTIVE", "Investigate vulnerable systems and uncover clues to shut down a simulated AI threat."],
      ["TOOLS & TECHNOLOGIES", "TryHackMe and Nmap."],
      ["WHAT I DID", "Collaborated with a team to scan target IP addresses and search systems for vulnerabilities and clues."],
      ["CHALLENGES & AREAS", "Network scanning, vulnerability discovery, ethical hacking fundamentals, interpreting findings, and team coordination."],
      ["RESULT & LEARNING", "Placed second out of seven teams on the leaderboard. I gained my first hands-on exposure to TryHackMe and an introduction to ethical hacking."],
      ["REAL-WORLD RELEVANCE", "The experience introduced a practical, collaborative approach to investigating systems and reinforced the value of learning security tools in a controlled environment."],
      ["EVIDENCE", "Leaderboard showing the team's second-place finish; TryHackMe challenge; event reflection and team placement post on LinkedIn; Tulane merchandise received for completing the competition."]
    ],
    evidence: ["Leaderboard screenshot — add image", "TryHackMe challenge — add URL", "LinkedIn reflection — add URL", "Event photo / merchandise — add image"]
  }
};

const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");
const toast = document.getElementById("toast");
let lastFocused = null;

function openProject(key) {
  const project = projectData[key];
  if (!project) return;
  lastFocused = document.activeElement;
  const blocks = project.blocks.map(([heading, body], index) => `
    <section class="detail-block ${index === 0 || index === 8 ? "wide" : ""}">
      <h3>${heading}</h3><p>${body}</p>
    </section>`).join("");
  const evidence = project.evidence.map(item => `<span class="evidence-item">${item}</span>`).join("");
  modalContent.innerHTML = `
    <div class="modal-kicker">${project.kicker}</div>
    <h2 id="modalTitle">${project.title}</h2>
    <p class="modal-intro">${project.intro}</p>
    <div class="detail-grid">${blocks}
      <section class="detail-block wide"><h3>PROJECT EVIDENCE / LINKS</h3><div class="evidence-list">${evidence}</div></section>
    </div>
    <p class="modal-footnote">Evidence marked “add” is a placeholder. No repository, screenshot, or document URL has been invented.</p>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}

function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll(".project-open").forEach(button => {
  button.addEventListener("click", () => openProject(button.dataset.project));
});
modal.querySelectorAll("[data-close]").forEach(element => element.addEventListener("click", closeProject));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeProject();
});

document.querySelectorAll(".placeholder-action").forEach(button => {
  button.addEventListener("click", () => {
    toast.textContent = `${button.dataset.label || "This link"}: add your URL before publishing.`;
    toast.classList.add("show");
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(() => toast.classList.remove("show"), 2800);
  });
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a[href^='#']");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => observer.observe(section));
}
