/** @file
 * Questionnaire answ are mapped to ExerciseDB filter values.
 * keys must match the ans saved in questionnaire_responses.
  */

const PREFERENCE_FILTERS = {
    "At-Home workouts": {equipments: ["bodyweight"]},
    "Cardio Workouts": {targetMuscles: ["cardiovascular system"], bodyparts: ["cardio"]},
    "Weight machines": {equipments: ["cable","leverage machine","tire"]},
    "Yoga": {equipments: ["bodyweight"]},
};

const GOAL_FILTERS ={
    "Flexibility": {equipments: ["cardio"]}, // work in progress
    "Build muscle": {equipments:["cable","leverage machine","tire"]}, //work in progress
    "Endurance": {targetMuscles: ["cardiovascular system"]} //needs a plan to build consistency and goals
};

const BARRIER_FILTERS = {
    "Lack of equipment": {equipments: ["bodyweight"]},
};

const LEVEL_RULES = {
  Beginner:     { sets: 2, reps: 10, holdSeconds: 20, avoidEquipment: ["barbell"], avoidNameKeywords: ["impossible", "one arm", "weighted", "single leg", "muscle up", "handstand"] },
  Intermediate: { sets: 3, reps: 12, holdSeconds: 30, avoidEquipment: [], avoidNameKeywords: [] },
  Advanced:     { sets: 4, reps: 12, holdSeconds: 45, avoidEquipment: [], avoidNameKeywords: [] },
};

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
    image: "...", //to-do: add Image of lower body
    bodyParts: ["lower legs", "upper legs"], //db not might have isolated glute workouts
 },
  core: {
    id: "core",
    title: "abdominal",
    category: "Strength",
    Subtitle: "Abs · Stability",
    image: "...", //to-do: add Image of core
    bodyParts: ["waist"], //db not might have isolated glute workouts
 },
};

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
  } else {
    exercise.reps = rules.reps;
  }
  return exercise;
}

/** Words that mean an exercise is held for time instead of counted in reps. */
const TIMED_KEYWORDS = ["stretch", "pose", "dog", "hold", "plank"];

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

module.exports = {PREFERENCE_FILTERS,GOAL_FILTERS,BARRIER_FILTERS,LEVEL_RULES,FOCUS_GROUPS, addFilters,toExercise,isTimed,shuffle};


