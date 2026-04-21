const textArea = document.getElementById("text")
const optionButtons = document.getElementById("option-buttons")

let state = {}

const startGame = () => {
    state = {}
    showText(1)
}

const showText = (showTextIndex) => {
    const textNode = gameText.find(text => text.id === showTextIndex)
    if (!textNode) {
        console.error("Scene not found:", showTextIndex)
        return
    }
    textArea.innerText = textNode.text

    optionButtons.innerHTML = ''

    textNode.options.forEach(option => {
    if (option.requiredState == null || option.requiredState(state)) {
        const button = document.createElement("button")
        button.innerText = option.text
        button.addEventListener("click", () => selectOption(option))
        optionButtons.appendChild(button)
    }
    })
}

const selectOption = (option) => {
    if (option.setState) {
        state = { ...state, ...option.setState }
    }
    showText(option.nextText)
}

const gameText = [
    {
    id: 1,
    text: "You come upon an abandoned house. Your curiousity is piqued. Could there be valuable antiques inside? You try the front door. It's unlocked.",
    options: [
        {
        text: "Enter the house",
        nextText: 2
        }
    ]
    },
    {
    id: 2,
    text: "You open the door and walk through. As soon as you step in the entranceway, the door slams shut behind you. You tug on the handle to no avail. You're trapped in the house. With no other options, you start looking around you.",
    options: [
        {
        text: "Start exploring",
        nextText: 3
        }
    ]
    },
    {
    id: 3, 
    text: "From the front hallway, you can visit the living room, the kitchen, head upstairs, or go downstairs",
    options: [
        {
        text: "Enter living room",
        nextText: 4
        },
        {
        text: "Go upstairs",
        nextText: 5
        },
        {
        text: "Go downstairs",
        nextText: 6
        },
        {
        text: "Enter kitchen",
        nextText: 7
        },
    ]
    },
    {
    id: 4,
    text: "You enter the living room",
    options: [
        {
        text: "Search the coffee table",
        nextText: 8,
        setState: {hasLetter: true}
        },
        {
        text: "Search the closet",
        nextText: 9,    
        },
        {
        text: "Return to hallway",
        nextText: 3
        },
    ]
    },
    {
    id: 8,
    text: "You find a letter that reads: There is no way out. I will die in this HOUSE. She will never let me leave.",
    options: [
        {
        text: "Go back",
        nextText: 4
        }
    ]
    },
    {
    id: 9,
    text: "A ghostly figure springs from the closet, cloaked in a ragged wedding dress. The horrific specter's face contorts in a hideous shriek as she grabs you and pulls you into the closet. The last thing you see is the closet door slamming shut behind you, trapping you in the dark.",
    options: [
        {
        text: "Try again",
        nextText: 1
        }
    ]
    },
    {
    id: 7,
    text: "You enter the kitchen",
    options: [
        {
        text: "Open the fridge",
        nextText: 10
        },
        {
        text: "Search the cupboards",
        nextText: 11,
        setState: {hasKnife: true}
        },
        {
        text: "Return to the hallway",
        nextText: 3
        },
        {
        text: "Go to the basement",
        nextText: 6
        }
    ]
    },
    {
    id: 10,
    text: "You pull the fridge open and are hit with a stench so foul you immediately start to choke. A miasma of green smoke emanates from the fridge, enveloping you in its toxic cloud. You sink to the floor, clutching your throat and gasping for breath. Everything goes dark.",
    options: [
        {
        text: "Try again",
        nextText: 1
        },
    ]
    },
    {
    id: 11,
    text: "In the cupboard, you find a bloodied knife. You decide to hang onto it. Just in case.",
    options: [
        {
        text: "Go back",
        nextText: 7    
        }
    ]
    },
    {
    id: 5,
    text: "Ahead of you, you see a bedroom, a bathroom, and a ladder leading to the attic",
    options: [
        {
        text: "Explore the bedroom",
        nextText: 12,
        },
        {
        text: "Check out the bathroom",
        nextText: 13
        },
        {
        text: "Go to the attic",
        nextText: 14    
        }
    ]     
    },
    {
    id: 12,
    text: "A giant four-poster bed dominates the room. It looks oddly inviting. A closed door stands to the side, and a large window looks out on a dark, wooded yard.",
    options: [
        {
        text: "Check out the bed",
        nextText: 15
        },
        {
        text: "Open the door",
        nextText: 16,
        setState: {hasBlankets: true}
        },
        {
        text: "Look out the window",
        nextText: 17
        },
        {
        text: "Leave bedroom",
        nextText: 5
        }
    ]
    },
    {
    id: 15,
    text: "The bed looks so, so, sooooo comfortable. You climb up and and lay your head on the pillow. The curtains close around you and you feel yourself drifting off to sleep. Forever.",
    options: [
        {
        text: "Try again",
        nextText: 1
        }
    ]
    },
    {
    id: 16,
    text: "You pull open the door, expecting the worst...and find a nearly empty closet. A pile of blankets are crumpled at the bottom. You decide to hang onto them, since the house is a little chilly.",
    options: [
        {
        text: "Go back",
        nextText: 12
        }
    ]
    },
    {
    id: 17,
    text: "You peer out the enormous window. The ground seems a surprising distance away. You push the glass and the window swings open. Could this be a way out?",
    options: [
        {
        text: "Climb down safely",
        requiredState: (currentState) => currentState.hasBlankets && currentState.hasRope,
        nextText: 18
        },
        {
        text: "Climb down with blankets",
        requiredState: (currentState) => currentState.hasBlankets && !currentState.hasRope,
        nextText: 19
        },
        {
        text: "Climb down with rope",
        requiredState: (currentState) => currentState.hasRope && !currentState.hasBlankets,
        nextText: 20
        },
        {
        text: "Jump out",
        requiredState: (currentState) => !currentState.hasRope && !currentState.hasBlankets,
        nextText: 21
        }
    ]
    },
    {
    id: 18,
    text: "You throw the blankets out the window and tie the rope to a bed post. You climb down the rope as far as it will go, then drop the rest of the way to the blankets. You land safely and immediately start sprinting away, putting as much distance between yourself and the house as you can. Congratulations! You escaped!",
    options: [
        {
        text: "Restart",
        nextText: 1
        }
    ]
    },
    {
    id: 19,
    text: "You throw the blankets out the window and jump out. The blankets do little to cushion your fall and you hear something snap in your leg. You try to get to your feet but the pain is too intense. You start crawling away from the house. You hear footsteps behind you, coming closer. Something grabs your leg and drags you, kicking and screaming, back towards the house. There is no escape.",
    options: [
        {
        text: "Try again",
        nextText: 1
        }
    ]
    },
    {
    id: 20,
    text: "You tie the rope to a bed post and throw the other end out the window. You start climbing, but the rope isn't long enough, so you let go and hope for the best. You hit the ground hard and hear something snap in your leg. You try to get to your feet but the pain is too intense. You start crawling away from the house. You hear footsteps behind you, coming closer. Something grabs your leg and drags you, kicking and screaming, back towards the house. There is no escape.",
    options: [
        {
        text: "Try again",
        nextText: 1
        }
    ]
    },
    {
    id: 21,
    text: "With no other options before you, you decide you jump. Just before you hit the ground, you think to yourself, 'I wish I'd never gone into that stupid house.'",
    options: [
        {
        text: "Try again",
        nextText: 1
        }
    ] 
    },
    {
    id: 13,
    text: "The cramped bathroom has a cracked, dirty mirror over an equally grimy sink, and a tiny bathtub full of dead bugs.",
    options: [
        {
        text: "Check the bathtub",
        nextText: 22
        },
        {
        text: "Look in the mirror",
        nextText: 23
        },
        {
        text: "Go back",
        nextText: 5
        }
    ]
    },
    {
    id: 23,
    text: "You gaze into the mirror. Your reflection gazes back. It starts to distort. Your face is replaced by a haunted, decaying visage of a woman wearing a veil. Her mouth opens wide in a silent scream...then keeps opening wider and wider until the mirror has turned into a gaping black hole that pulls you in. You disappear into the void.",
    options: [
        {
        text: "Try again",
        nextText: 1
        }
    ]
    },
    {
    id: 22,
    text: "You peer into the bathtub. You jiggle the faucet. Nothing happens.",
    options: [
        {
        text: "Keep checking bathroom",
        nextText: 13
        }
    ]
    },
    {
    id: 14,
    text: "You climb the ladder to the attic. It's bare except for an old steamer trunk...and a noose hanging from the rafters.",
    options: [
        {
        text: "Open trunk",
        nextText: 24
        },
        {
        text: "Check noose",
        nextText: 25
        },
        {
        text: "Go back down",
        nextText: 5
        }
    ]
    },
    {
    id: 24,
    text: "The steamer trunk contains a yellowed wedding dress and numerous wedding photos, all featuring the same woman but different men",
    options: [
        {
        text: "Keep exploring",
        nextText: 14
        },
    ]
    },
    {
    id: 25,
    text: "The existence of the noose in the creepy attic of the creepy house is distressing. But the rope looks very sturdy",
    options: [
        {
        text: "Keep exploring",
        requiredState: (currentState) => !currentState.hasKnife,
        nextText: 14
        },
        {
        text: "Cut it down",
        requiredState: (currentState) => currentState.hasKnife,
        nextText: 26 
        }
    ]
    }, 
    {
    id: 26,
    text: "This rope will come in handy. Hopefully",
    setState: {hasRope: true},
    options: [
        {
        text: "Keep exploring",
        nextText: 14
        }
    ]
    },
    {
    id: 6,
    text: "In the dark basement, you see a trapdoor in the floor and a door that looks like it leads outside",
    options: [
        {
        text: "Try the trapdoor",
        nextText: 29
        },
        {
        text: "Try the back door",
        nextText: 32
        },
        {
        text: "Go back upstairs",
        nextText: 3    
        },
        {
        text: "Go to the kitchen",
        nextText: 7
        }
    ]    
    },
    {
    id: 29,
    text: "The trapdoor handle has a lock protected by a five-digit code. Maybe you can figure out the password.",
    options: [
        {
        text: "HOUSE",
        requiredState: (currentState) => currentState.hasLetter,
        nextText: 30
        },
        {
        text: "ESCAPE",
        nextText: 31
        },
        {
        text: "GETOUT",
        nextText: 31
        },
        {
        text: "FLEE",
        nextText: 31
        }
    ]
    },
    {
    id: 31,
    text: "That wasn't it",
    options: [
        {
        text: "Try again",
        nextText: 29
        },
        {
        text: "Keep exploring",
        nextText: 6
        }
    ]
    },
    {
    id: 32,
    text: "You pull on the handle. It's locked. You bang on the door. It doesn't move.",
    options: [
        {
        text: "Keep exploring",
        nextText: 6
        }
    ]
    },
    {
    id: 30,
    text: "The trapdoor pops open. A set of crumbling stone steps leads into a dark tunnel. You descend and grope your way through the dark. After what feels like an eternity, you see a light ahead. The tunnel floor curves upward until it comes to an end right below a manhole cover. You push it open and crawl out. You've emerged in a friendly-looking suburb. A woman mowing her lawn starts when you emerge from the hole, but you're too relieved to care. Congratulations! You escaped!",
    options: [
        {
        text: "Restart",
        nextText: 1
        }
    ]
    }
]

startGame()