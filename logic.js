let hasUniform = true;
let hasIdcard = false;

if (hasUniform && hasIdcard) {
    console.log("Student is allowed into assembly");
}
else {
    console.log ("Student is not allowed into assembly");
}

if (hasUniform || hasIdcard){
    console.log("student is allowed into assembly");
}
else{
    console.log ("Student is not allowed into assembly");
}

console.log("opposite of has uniform:", !hasUniform);
