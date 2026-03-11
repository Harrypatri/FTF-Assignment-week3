let subject = ["Mathematic", "English", "Physics", "Chemistry"];
console.log ("all subject:", subject);

subject.push ("Geography");
console.log (subject);

subject.unshift ("French");
console.log (subject);

subject.pop ("Geography");
console.log(subject);

console.log ("first subject:", subject[0]);
console.log ("last subject:", subject[subject.length -1]);
console.log ("Total subject:", subject.length);