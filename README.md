Mystery mansion

onLoad: introductory text
Button: Enter house >>

onClick: replace text
Button: Enter living room
Button: Go up the stairs
Button: Enter kitchen
Button: Go down the stairs

	Living room
Search coffee table >> find letter >> letter contains clue
Search closet >> game ends
Go back to hallway >>

	Kitchen
Open fridge >> game ends
Search cupboards >> find knife
Go back to hallway >>
Go to basement >>

	Upstairs
Enter bedroom >>
Enter attic >>
Go to bathroom >>
Go back downstairs >>

	Bedroom 
Examine bed >> game ends
Search closet >> find extra blankets
Look out window >> IF has rope = true & has blankets = false, climb out window, fall break ankle, ELSE IF has blankets = true & has rope = false, text , ELSE IF has rope & has blankets = true, end game, ELSE if has blankets & has rope = 
Go back >>

	Bathroom 
Look in mirror >> nothing happens
Search bathtub >> game ends
Go back >>

	Attic 
Search chest >> find wedding dress and lots of wedding photos
Investigate noose >> IF has knife = true, option to cut rope, ELSE do nothing
Go back >>

	Downstairs 
Open trapdoor >> create form >> input code from letter. If correct, end game, if incorrect try again. 
Investigate back door >> game ends
Go upstairs >>
Go to kitchen >>
