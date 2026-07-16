// =============================
// PROJECT LUNAR
// Phase 1 Interactions
// =============================



// INTRO → ENVELOPE


function openStory(){

    document
    .getElementById("intro")
    .classList
    .add("hidden");



    document
    .getElementById("envelopeScene")
    .classList
    .remove("hidden");

}





// ENVELOPE → LETTER


function openEnvelope(){


    document
    .getElementById("envelopeScene")
    .classList
    .add("hidden");



    document
    .getElementById("letterScene")
    .classList
    .remove("hidden");



    startLetter();


}






// LETTER TYPING EFFECT


const letter = `

Happy Birthday Shrasta ❤️


Today is a day made to celebrate you.


I wanted to create something special,
something that reminds you how amazing you are.


I hope this little surprise brings a smile
to your face.


May this year bring you happiness,
beautiful memories,
and everything your heart wishes for.


Happy 16th Birthday ✨


`;



let letterIndex = 0;




function startLetter(){

    let box =
    document.getElementById("letterText");


    function type(){


        if(letterIndex < letter.length){


            box.innerHTML +=
            letter.charAt(letterIndex);


            letterIndex++;


            setTimeout(type,45);


        }

        else{


            document
            .getElementById("continueBtn")
            .style.display="inline-block";


        }


    }


    type();


}



    type();


}
