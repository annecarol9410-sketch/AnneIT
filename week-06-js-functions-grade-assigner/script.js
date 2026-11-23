function assignedScore(score) {

    // score needs to be between 0 and 100, so check this first
    if (score < 0 || score > 100) {
        return "Invalid score. Please return a number between 0 and 100.";
    } else if (score >= 90) {
        // anything above or equal to 90 is an A
        return "Good job! You got an A!";
    } else if (score >= 80) {
        // we already made sure that the score is not >= 90, so now we check for numbers
        // >= 80 but less than 90 for a B
        return "You did well. You got a B :)";
    } else if (score >= 70) {
        // we already made sure that the score is not >= 80, so now we check for numbers
        // >= 70 but less than 80 for a C
        return "You did ok. You got a C.";
    } else if (score >= 60) {
        // we already made sure that the score is not >= 70, so now we check for numbers
        // >= 60 but less than 70 for a D
        return "You can improve. You got a D.";
    } else {
        // already checked everything above 60, so we can just use an else condition 
        // instead of else if because everything else is below 60
        return "Let's practice together for the next test. You got an F.";
    }

}

alert(assignedScore(92));

/*
 * Testing the following cases but leaving them commented out for submission.
 * ✓ 95 should return an A message.
 * ✓ 85 should return a B message.
 * ✓ 75 should return a C message.
 * ✓ 65 should return a D message.
 * ✓ 50 should return an F message.
*/
// alert(assignedScore(95));
// alert(assignedScore(85));
// alert(assignedScore(75));
// alert(assignedScore(65));
// alert(assignedScore(50));

// make sure we don't include numbers < 0 or > 100
// alert(assignedScore(105));
// alert(assignedScore(-5));