/** @file
 * Questionnaire answ are mapped to ExerciseDB filter values.
 * keys must match the ans saved in questionnaire_responses.
  */

const PREFERENCE_FILTERS = {
    "At-Home workouts": {equipments: ["bodyweight"]},
    "Cardio": { bodyparts: ["cardio"]},
    "Weight machines": {equipments: ["cable","leverage machine","tire"]},
    "Yoga": {equipments: ["bodyweight"]},
};

const GOAL_FILTERS ={
    "Flexibility": {bodyParts:["back","waist", "upper legs"]}, // work in progress
    "Build muscle": { bodyParts: ["chest", "back", "upper arms", "shoulders", "upper legs"] }, //work in progress
    "Endurance": {targetMuscles: ["cardiovascular system"]},
    "Lose weight": { bodyParts: ["cardio"] }, //needs a plan to build consistency and goals
    "Toned": { bodyParts: ["waist", "upper arms", "upper legs"] },
};

const BARRIER_FILTERS = {
    "Lack of equipment": {equipments: ["bodyweight"]},
};

const LEVEL_RULES = {
  Beginner:     { sets: 2, reps: 10, holdSeconds: 20, avoidEquipment: ["barbell"], avoidNameKeywords: ["impossible", "one arm", "weighted", "single leg", "muscle up", "handstand"] },
  Intermediate: { sets: 3, reps: 12, holdSeconds: 30, avoidEquipment: [], avoidNameKeywords: [] },
  Advanced:     { sets: 4, reps: 12, holdSeconds: 45, avoidEquipment: [], avoidNameKeywords: [] },
};

// Workout length in minutes → number of exercises. 
const TIME_RULES = { 10: 2, 20: 4, 30: 6, 60: 10 };
 
// Default workout length, and the shorter length used when "Time" is a barrier.
const DEFAULT_MINUTES = 30;
const SHORT_MINUTES = 20;
 
// Display info for the featured plan of each goal. `timed` plans use seconds instead of reps.
const GOAL_PLANS = {
  "Flexibility": {
    title: "Mobility & Flexibility",
    image: "https://i.pinimg.com/736x/47/ef/cc/47efcc650dc631bdc16e6ec37c9e8a5d.jpg",
    timed: true,
  },
  "Build muscle": {
    title: "Build Muscle",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e",
    timed: false,
  },
  "Bulk": {
    title: "Strength & Size",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e",
    timed: false,
  },
  "Lose weight": {
    title: "Fat-Burning Cardio",
    image: "https://i.pinimg.com/1200x/41/7d/9e/417d9ec566e9d0cb6930990079360d99.jpg",
    timed: true,
  },
  "Endurance": {
    title: "Endurance Builder",
    image: "https://i.pinimg.com/1200x/41/7d/9e/417d9ec566e9d0cb6930990079360d99.jpg",
    timed: true,
  },
  "Toned": {
    title: "Tone & Define",
    image: "https://i.pinimg.com/1200x/73/dc/2d/73dc2d4cec21a83bff4cdb0bde269c62.jpg",
    timed: false,
  },
};
 
/** Goal used when the user picked no goals. */
const DEFAULT_GOAL = "Toned";

const FOCUS_GROUPS = {
  upper: {
    id: "upper",
    title: "Upper Body",
    category: "Strength",
    subtitle: "Arms · Chest · Back",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e",
    bodyParts: ["chest", "back", "upper arms", "shoulders"],
  },
   
 lower: {
    id: "lower",
    title: "Lower Body",
    category: "Strength",
    Subtitle: "·legs · hamstrings ",
    image: "https://i.pinimg.com/736x/c9/a8/ed/c9a8ed282dc7e38def621a76a7a71bd3.jpg", //to-do: add Image of lower body
    bodyParts: ["lower legs", "upper legs"], //db not might have isolated glute workouts
 },
  core: {
    id: "core",
    title: "abdominal",
    category: "Strength",
    Subtitle: "Abs · Stability",
    image: "https://i.pinimg.com/1200x/ce/78/6a/ce786ab04ac3632ac42305b015ab06d2.jpg", //to-do: add Image of core
    bodyParts: ["waist"],
 },
};

const GOAL_TO_FOCUS = {
  "Flexibility": ["core", "lower"],
  "Build muscle": ["upper", "lower"],
  "Bulk": ["upper", "lower"],
  "Lose weight": ["lower", "core"],
  "Endurance": ["lower", "core"],
  "Toned": ["upper", "core"],
};
 
/** Words that mean an exercise is held for time instead of counted in reps. */
const TIMED_KEYWORDS = ["stretch", "pose", "dog", "hold", "plank"];
/*
*JSDOC to-do
*/
function addFilters(answers,lookup, filters){
    for(const answer of answers) {
        const match = lookup[answer]; //user answer are matched to filter options
        if(!match) continue;  //skip unmapped answ

        for(const [key,values] of Object.entries(match)){
            filters[key] = filters[key] || [];
            filters[key].push(...values);
        }
    }
}

//Collects the equipement the user based on preference and barriers
function equipmentFor(answers) {
  const extra = {};
  addFilters(answers.workout_preferences || [], PREFERENCE_FILTERS, extra);
  addFilters(answers.barriers || [], BARRIER_FILTERS, extra);
  return extra.equipments ? [...new Set(extra.equipments)] : null;
}

//Describes the equipment limit in words for the workout cards
function equipmentLabel(equipments) {
  if (!equipments) return "Any equipment";
  if (equipments.length === 1 && equipments[0] === "bodyweight") return "No equipment";
  return "Equipment needed";
}
//picks one of the user's goals at random or default goal if none
function pickGoal(goals) {
  const known = (goals || []).filter((goal) => GOAL_PLANS[goal]);
  if (known.length === 0) return DEFAULT_GOAL;
  return known[Math.floor(Math.random() * known.length)];
}
 
//Workout length for the user
function minutesFor(barriers) {
  return (barriers || []).includes("Time") ? SHORT_MINUTES : DEFAULT_MINUTES;
}

//Lists the focus cards to show for the user's goals
function focusGroupsFor(goals) {
  const ids = [];
  for (const goal of goals || []) {
    for (const id of GOAL_TO_FOCUS[goal] || []) {
      if (!ids.includes(id)) ids.push(id);
    }
  }
  const chosen = ids.length > 0 ? ids : Object.keys(FOCUS_GROUPS);
  return chosen.map((id) => {
    const { bodyParts, ...display } = FOCUS_GROUPS[id];
    return display;
  });
}
 
/**
 * Converts an ExerciseDB exercise into the app's exercise shape.
 * @param {Object} ex - One exercise from ExerciseDB's `data` list.
 * @param {Object} rules - The user's LEVEL_RULES entry.
 * @param {boolean} timed - true for holds (seconds), false for reps.
 * @returns {Object} { id, name, gifUrl, instructions, sets, reps or seconds }
 */

function toExercise(ex, rules, timed) {
  const exercise = {
    id: ex.exerciseId,
    name: ex.name,
    gifUrl: ex.gifUrl,
    instructions: ex.instructions,
    sets: rules.sets,
  };

  if (timed) {
    exercise.seconds = rules.holdSeconds; 
    exercise.duration = `${rules.sets} sets of ${rules.holdSeconds} seconds`;
  } else {
    exercise.reps = rules.reps;
    exercise.duration = `${rules.sets} sets of ${rules.reps}`;
  }
  return exercise;
}

/**
 * Checks whether an exercise should be timed (seconds) instead of reps.
 * @param {Object} ex - One exercise from ExerciseDB.
 * @returns {boolean} true if its name contains a timed keyword.
 */
function isTimed(ex) {
  const name = ex.name.toLowerCase();
  return TIMED_KEYWORDS.some((word) => name.includes(word));
}

/**
 * Returns a shuffled copy of a list using Fisher-Yates method, so users get variety.
 * The original list is not changed.
 * @param {Array} list - Any array.
 * @returns {Array} A new array in random order.
 */
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

//removes exercises the user's level should avoid,by equipment or by name.
function filterByLevel(exercises, rules) {
  return exercises.filter((ex) => {
    const name = ex.name.toLowerCase();
    const badEquipment = ex.equipments.some((eq) => rules.avoidEquipment.includes(eq));
    const badName = rules.avoidNameKeywords.some((word) => name.includes(word));
    return !badEquipment && !badName;
  });
}

module.exports = {PREFERENCE_FILTERS, GOAL_FILTERS, BARRIER_FILTERS,
  LEVEL_RULES, TIME_RULES, GOAL_PLANS, FOCUS_GROUPS, GOAL_TO_FOCUS,
  addFilters, equipmentFor, equipmentLabel, pickGoal, minutesFor, focusGroupsFor,
  toExercise, isTimed, shuffle, filterByLevel};

