const { toExercise, isTimed, addFilters, shuffle } = require("./workoutFilters");

test("timed exercise gets seconds instead of reps", () => {
  const ex = { exerciseId: "1", name: "plank", gifUrl: "", instructions: [] };
  const rules = { sets: 2, reps: 10, holdSeconds: 20 };

  const result = toExercise(ex, rules, true);

  expect(result.seconds).toBe(20);
  expect(result.reps).toBeUndefined();
});

// isTimed
test("isTimed: 'plank' is timed", () => {
  expect(isTimed({ name: "plank" })).toBe(true);
});

test("isTimed: 'push-up' is not timed", () => {
  expect(isTimed({ name: "push-up" })).toBe(false); 
});

// addFilters
test("addFilters: unmapped answer is skipped", () => {
  const filters = {};
  const lookup = { "Cardio": { bodyParts: ["cardio"] } };

  addFilters(["Swimming"], lookup, filters);

  expect(filters).toEqual(filters);
});

// shuffle
test("shuffle: does not change the original list", () => {
  const original = [1, 2, 3, 4];
  shuffle(original);
  expect(original).toEqual([1,2,3,4]);
});