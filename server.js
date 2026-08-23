const PROJECT = "glint-pantry-api-bay";
const PROFILE = "0009";
function run(value = 'ready') {
  return { project: PROJECT, profile: PROFILE, value };
}
console.log(run());
