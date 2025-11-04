/*character site script*/

/*button should change the text and image*/
function g1() {
        document.getElementById("characterDesc").innerHTML = "Second in command to the decepticon faction, Starscream is an audacious but arrogant warrior on the battlefield. He is well-known for his traitorous schemes to overthrow his leader, Megatron, horrendously failing every time. The seeker is not to be underestimated though, for he is a brilliant tactician who has proven his way through the ranks of the Decepticons.";
        document.getElementById("versionName").innerHTML = "Generation 1";
        document.getElementById("chImage").src = "assets/g1 starscream.jpg";
    }

function IDW () {
        document.getElementById("characterDesc").innerHTML = "Plagued by his fears, this version of Starscream is known to be less ambitious. With genuine intentions to change the society he was born into, IDW Starscream fought for freedom for millenia, where the objective he initially had became convoluted (much like it did for everyone). Post-war, he continuously sabotaged himself, leading to distrust from those around him as he tried to change and lead their planet into a better future.";
        document.getElementById("versionName").innerHTML = "IDW comics";
        document.getElementById("chImage").src = "assets/idwStar.png";
        document.getElementById("chImage").setAttribute("width", "550");
    }

function tfone() {
        document.getElementById("characterDesc").innerHTML = "Upon witnessing the betrayal of Sentinel Prime, Starscream chose to defect and retreat with the rest of the high guard, becoming leader and trying to take down the false prime from the shadows. After his encounter with the main cast (and a heavy beat down due to his arrogance) he is captured, but witnesses the fall of the prime and the rise of a new one, where he decides to join the decepticon cause created by D-16 now turned Megatron.";
        document.getElementById("versionName").innerHTML = "Transformers One";
        document.getElementById("chImage").src = "assets/tfone1.png";
        document.getElementById("chImage").setAttribute("width", "600");
        document.getElementById("chImage").setAttribute("height", "350");
}

function es() {
        document.getElementById("characterDesc").innerHTML = "Unlike most of his counterparts, this version of Starscream is introduced after his capture by the autobots, making his hatred for his defected leader very clear. After his escape, he leads his few seekers in the interest of survival. Despite all the hardships he faces, finding someone sympathetic to him leaves an impact on him. Even though offered acceptance and safety, he fervently refuses and leaves, preferring to fend for himself in the world rather than be in proximity to Megatron.";
        document.getElementById("versionName").innerHTML = "Earthspark";
        document.getElementById("chImage").src = "assets/es1.jpg";
        document.getElementById("chImage").setAttribute("width", "600");
        document.getElementById("chImage").setAttribute("height", "380");
}