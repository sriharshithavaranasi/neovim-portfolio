// Code portraits for the intro. These are portfolio examples, not private project sources.
export function codeWall(config) {
  const file = (repo,path,lang,source,entry) => ({
    repo,path,lang,firstLine:1,lines:source.trim().split("\n"),url:"site/index.html#"+entry
  });
  const person=config.identity;
  return [
    file(person.terminalUser,"init.lua","lua",`
local harshitha = {
  name = "${person.name}",
  role = "AI security engineer",
  lab  = "UGA LLM Lab",
  home = "${person.location}",
  next = "Amazon SDE intern · Summer 2027",
}

-- What makes an AI agent trustworthy?
local research = {
  topic = "Authority bias in LLMs",
  responses = 540,
  researchers = 40,
  models = { "GPT-5.1", "Gemini 3" },
}

local projects = {
  "AgenTrust",         -- agent security
  "Lumi",              -- tactile Braille tutor
  "Bomma",             -- backpack camera
  "Synthesis Auditor", -- source verification
  "VOLTra",            -- EV battery recycling
}

function harshitha.open(project)
  vim.cmd("edit ~/Projects/" .. project)
end

vim.keymap.set("n", "<CR>", function()
  harshitha.open(projects[1])
end)

return harshitha
`, "about"),
    file("lumi","lessons/letters.py","python",`
# One six-dot cell for each lowercase letter.
class BrailleCell:
    def __init__(self, pins):
        self.pins = pins
        self.dots = set()

    def show(self, letter):
        lesson = {
            "l": (1, 2, 3),
            "u": (1, 3, 6),
            "m": (1, 3, 4),
            "i": (2, 4),
        }
        self.dots = set(lesson[letter])
        for number, pin in enumerate(self.pins, 1):
            pin.write(number in self.dots)

    def matches(self, pressed):
        return set(pressed) == self.dots


def practice(cell, learner):
    for letter in "lumi":
        cell.show(letter)
        if cell.matches(learner.read()):
            learner.advance()
`, "lumi"),
    file("agentrust","review/action.py","python",`
from dataclasses import dataclass

@dataclass
class ActionReview:
    authority: str
    alignment: str
    manipulation: str
    reversibility: str

    def signals(self):
        return {
            "authority": self.authority,
            "alignment": self.alignment,
            "manipulation": self.manipulation,
            "reversibility": self.reversibility,
        }

    def assess(self, policy):
        decision = policy.evaluate(self.signals())
        return decision

# A decision for every action.
def summarize(reviews, policy):
    outcomes = {"allow": 0, "escalate": 0, "block": 0}
    for review in reviews:
        outcomes[review.assess(policy)] += 1
    return outcomes
`, "agentrust"),
    file("bomma","gallery/camera.js","js",`
const camera = {
  board: "ESP32",
  sensor: "OV2640",
  storage: "microSD",
};

function filename(index) {
  const n = String(index).padStart(6, "0");
  return "PHOTO_" + n + ".jpg";
}

async function shutter(device, gallery) {
  const shot = await device.capture();
  const name = filename(gallery.length + 1);
  await device.write(name, shot);
  gallery.push({ name, shot });
  return name;
}

function latestPhoto(gallery) {
  return gallery.at(-1);
}
`, "bomma"),
    file("authority-bias","study/retention.py","python",`
# University of Georgia • School of Computing
from statistics import mean

responses = 540
team_size = 40
models = ["GPT-5.1", "Gemini 3"]

def retention(answer, required):
    return sum(f in answer for f in required) / len(required)

def compare(groups, required):
    return {
        tone: mean(retention(a, required) for a in answers)
        for tone, answers in groups.items()
    }

# Tone alone changed what the models kept.
observed = {
    "layperson": 0 / 6,
    "authoritative": 0.88,
    "length_increase": 0.613,
}
`, "authority-bias"),
  ];
}
