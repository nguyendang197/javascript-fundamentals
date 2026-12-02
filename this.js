/**
 * The "this" keyword defines the context/environment that a variable or function is used or executed
 */
const person = {
  name: "Nguyen",
  job: "Developer",
  summary: function() {
    // The below return will give an error "not defined" if this isn't used
    return this.name + " is a " + this.job + ".";
  },
  extraSummary: function() {
    return this.summary() + " Processing complete.";
  }
}
console.log(person.summary());
console.log(person.extraSummary());
