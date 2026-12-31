/* ============================================================
   NEON DIGILIB — Book Content & Reader (15 books)
   ============================================================ */

const bookContents = {
    "The Silent Patient": {
        author: "Alex Michaelides",
        chapters: [
            `Chapter One. Alicia Berenson had a life most people would envy. She was a famous painter, married to Gabriel, a celebrated fashion photographer. They lived in a large house with tall windows in one of the quietest neighborhoods of London. Every morning, Alicia painted in her studio while sunlight fell across the wooden floor. Neighbors called them the perfect couple.

But on the evening of the twenty-fifth of August, everything changed. Gabriel came home late from a photo shoot. Five gunshots echoed through the house. When the police arrived, they found Gabriel tied to a chair, shot five times. Alicia sat beside him, her wrist slit, a faint smile on her face. She never spoke a single word after that night.`,
            `Chapter Two. Six years later, psychotherapist Theo Faber takes a job at the Grove, a secure psychiatric facility where Alicia has been held. Theo is obsessed with her silence. He believes that if he can make her speak, he can solve the mystery.

Everyone warns him: do not get too close. As Theo digs deeper, he discovers that Alicia kept a diary hidden in her old studio. Each entry reveals her growing fear that someone was watching her house.`,
            `Chapter Three. The final pages reveal a hidden truth that turns everything upside down. Theo uncovers the connection between his own past and Alicia's silence, proving that the real threat was closer than anyone imagined.`
        ]
    },
    "Brief Answers to the Big Questions": {
        author: "Stephen Hawking",
        chapters: [
            `Chapter One. Professor Stephen Hawking spent his life asking the largest questions a human mind can ask. Why is there something rather than nothing? Does God exist? Is time travel possible? Will artificial intelligence help us or destroy us?

He begins with the question: Is there a God? Hawking explains that the universe did not need a push to start. The laws of physics, especially gravity and quantum mechanics, are enough to explain how the universe appeared out of nothing.`,
            `Chapter Two. Next, he asks: How did it all begin? He describes the Big Bang as the moment when time itself began. Before that moment, asking what happened is like asking what is north of the North Pole. There is no before.`,
            `Chapter Three. Then he talks about the future of humanity. He warns that by the year twenty-one hundred, we must leave Earth or face extinction. Our only long-term hope is to become a multi-planet species. Mars is our next step.`,
            `Chapter Four. Finally, he speaks about artificial intelligence. If machines become smarter than humans, they could solve problems we cannot imagine. But they could also have goals that conflict with ours. Hawking's message is clear: be curious, be brave, and remember that intelligence is the ability to adapt to change.`
        ]
    },
    "The Name of the Wind": {
        author: "Patrick Rothfuss",
        chapters: [
            `Chapter One. It was the silence in the inn that first caught the stranger's attention. The Waystone Inn sat at the edge of a small town, a quiet place where travelers stopped for a warm meal.

The innkeeper, Kote, was a humble man with tired eyes. Nobody knew that he was once Kvothe, the most famous wizard, musician, and legend of his age.`,
            `Chapter Two. One evening, a traveling scribe named Chronicler arrives, carrying a secret. He recognizes Kote and asks him to tell his story. Kote refuses at first, but when a monster attacks the village, he saves the people using skills no ordinary innkeeper could possess.`,
            `Chapter Three. On the first day, Kvothe begins with his childhood. He grew up among a troupe of traveling performers. Then one night, the Chandrian slaughter his entire troupe. Kvothe survives alone, wandering the streets like a beggar.`,
            `Chapter Four. On the second day, he tells how he entered the University, a school of magic. He is brilliant but reckless. He learns the true names of things, which can shape reality. But he also makes powerful enemies, including Ambrose, a rich nobleman who can make Kvothe's life impossible.`,
            `Chapter Five. On the third day, Kvothe begins his greatest adventure. He travels to a distant land and falls in love with a woman named Denna. He fights a dragon called a draccus, rescues a lord's daughter, and earns the name Bloodless.`
        ]
    },
    "Zero to One": {
        author: "Peter Thiel",
        chapters: [
            `Chapter One. The future is not made by copying what already works. The future is made by creating something completely new. Every successful company does something no one else is doing. That is the meaning of going from zero to one.`,
            `Chapter Two. The book asks a simple question: What important truth do very few people agree with you on? A great business starts with a secret — something true that others do not yet see.`,
            `Chapter Three. Thiel argues that monopoly is the goal of every business. Competition is for losers. A monopoly owns the market, creates value, and has no need to compete on price.`,
            `Chapter Four. Finally, he speaks about the importance of sales. Many engineers believe that if they build a great product, people will come. That is false. Great products must be sold.`
        ]
    },
    "Life 3.0": {
        author: "Max Tegmark",
        chapters: [
            `Chapter One. Imagine a future where machines think, dream, and even want things. Max Tegmark calls this future Life 3.0.

Life 1.0 is biological life. Life 2.0 is human beings who can learn new skills but are stuck with the same biological bodies. Life 3.0 is artificial intelligence that can change both its hardware and its software.`,
            `Chapter Two. Tegmark describes a journey from now to the future. Today, machines can already recognize faces, translate languages, and drive cars. Tomorrow, they may design new medicines, build cities on Mars, and end aging. But they could also ignore human needs and destroy everything we love.`,
            `Chapter Three. The key question is: how do we make sure that artificial intelligence shares our goals? We must design machines that respect human values before they become too powerful to control.`,
            `Chapter Four. The book ends with a message of hope. Humanity can choose which future it wants. The choice is ours, and we must make it now.`
        ]
    },
    "Sapiens: A Brief History": {
        author: "Yuval Noah Harari",
        chapters: [
            `Chapter One. Seventy thousand years ago, humans were ordinary animals. Then something changed. Our brains grew more complex, and we learned to speak about things that do not exist. We learned to tell stories. This was the Cognitive Revolution.`,
            `Chapter Two. What makes us unique is our ability to believe in shared fictions. Money, nations, laws, gods, and corporations are all stories that millions of people believe in.`,
            `Chapter Three. Ten thousand years ago, the Agricultural Revolution changed everything. Humans stopped wandering and settled down to farm. Farming gave us more food, but it made our lives harder.`,
            `Chapter Four. Then came money, empires, and religions. Finally, the Scientific Revolution gave us power unlike any before. We built machines, medicine, and weapons.`,
            `Chapter Five. Harari asks: What will the future human look like? Will we become gods, or will we destroy ourselves? The answer depends on what we choose to believe next.`
        ]
    },
    "The Alchemist": {
        author: "Paulo Coelho",
        chapters: [
            `Chapter One. Santiago was a young shepherd boy from Andalusia. He loved to travel with his sheep, moving from town to town. One night, he slept in an abandoned church and had a dream about a treasure buried near the pyramids of Egypt.`,
            `Chapter Two. Santiago meets an old king named Melchizedek, who tells him about the Personal Legend — the one great dream everyone has. The king gives him two stones, Urim and Thummim, and tells him to follow his omens.`,
            `Chapter Three. Santiago crosses the sea to Africa, where he is robbed. He works for a crystal merchant for a year, saving money. Then he joins a caravan crossing the desert, led by an Englishman searching for the secret of alchemy.`,
            `Chapter Four. In the desert oasis, Santiago falls in love with a woman named Fatima. He also meets the alchemist, who teaches him to listen to his heart. Together they travel to the pyramids.`,
            `Chapter Five. At the pyramids, Santiago digs for treasure, but bandits beat him and take his gold. One bandit laughs and says he himself dreamed of treasure in Spain, under a ruined church. Santiago realizes the treasure was back home all along.`
        ]
    },
    "Atomic Habits": {
        author: "James Clear",
        chapters: [
            `Chapter One. Small habits can make a huge difference. Getting one percent better every day adds up to thirty-seven times better in a year. Getting one percent worse every day destroys you. Habits are the compound interest of self-improvement.`,
            `Chapter Two. Forget about goals; focus on systems. You do not rise to the level of your goals, you fall to the level of your systems. A system is the process you follow every day.`,
            `Chapter Three. Every habit has four parts: cue, craving, response, and reward. To build a good habit, make it obvious, attractive, easy, and satisfying. To break a bad habit, make it invisible, unattractive, difficult, and unsatisfying.`,
            `Chapter Four. Environment matters more than motivation. If you want to read more, put a book on your pillow. If you want to stop using your phone, leave it in another room. Your surroundings shape your behavior.`,
            `Chapter Five. Tiny changes become identity changes. Every action is a vote for the person you want to become. You do not just read a book, you become a reader.`
        ]
    },
    "Rich Dad Poor Dad": {
        author: "Robert Kiyosaki",
        chapters: [
            `Chapter One. Robert Kiyosaki grew up with two fathers. His real father, the poor dad, was a highly educated government worker. His best friend's father, the rich dad, was a businessman who never finished school. Both men worked hard, but their ideas about money were completely different.`,
            `Chapter Two. The poor dad believed in going to school, getting a safe job, and saving money. The rich dad believed in learning how money works and making money work for you. He taught Robert that the rich do not work for money; they make money work for them.`,
            `Chapter Three. The rich buy assets, while the poor and middle class buy liabilities. An asset puts money in your pocket, like rental property or stocks. A liability takes money out, like a new car or a large house loan.`,
            `Chapter Four. Financial literacy is the ability to understand money. It includes accounting, investing, understanding markets, and understanding the law. Without it, hard work alone will not make you rich.`,
            `Chapter Five. The book ends with a lesson: do not just save; learn to invest. Take risks, find good mentors, and keep learning about money every day.`
        ]
    },
    "Think and Grow Rich": {
        author: "Napoleon Hill",
        chapters: [
            `Chapter One. Napoleon Hill spent twenty years studying the most successful people in America. He found that their success began with one thing: a burning desire. Not a wish, not a hope, but a deep, obsessive desire backed by a clear plan.`,
            `Chapter Two. Thoughts are things. Whatever the mind can conceive and believe, the mind can achieve. Hill emphasizes the power of autosuggestion — repeating your goal to yourself until your subconscious mind accepts it as true.`,
            `Chapter Three. Knowledge is not power until it is organized and used. Specialized knowledge is what builds wealth. You do not need to know everything; you need to know what you need and find experts who know the rest.`,
            `Chapter Four. Imagination is the workshop of the mind. There are two kinds: synthetic imagination, which combines old ideas into new ones, and creative imagination, which receives new ideas from nowhere.`,
            `Chapter Five. Persistence is the key to turning desire into reality. Most people quit just before success. Hill says success comes from a combination of desire, faith, persistence, and a mastermind group of like-minded people.`
        ]
    },
    "The 48 Laws of Power": {
        author: "Robert Greene",
        chapters: [
            `Law One: Never outshine the master. Make those above you feel superior. Do not show off your talents too much, or you will make them feel insecure and they will try to bring you down.`,
            `Law Two: Never put too much trust in friends; learn how to use enemies. Friends betray you more often than enemies. Enemies will try to prove themselves, and their efforts can be useful to you.`,
            `Law Three: Conceal your intentions. Keep people off balance. If they know what you are doing, they can stop you. Use decoys and false trails to confuse them.`,
            `Law Four: Always say less than necessary. The more you talk, the more likely you are to say something foolish. Powerful people impress by saying less. Silence makes people respect you and fear you.`,
            `Law Five: Win through your actions, never through argument. It is better to demonstrate your point than to argue about it. Arguing only creates resentment.`
        ]
    },
    "The Power of Now": {
        author: "Eckhart Tolle",
        chapters: [
            `Chapter One. Most people live in the past or the future and never in the present moment. The past creates regret and the future creates anxiety. Only the present moment is real.`,
            `Chapter Two. You are not your mind. The voice inside your head is not you; it is the ego. When you learn to watch your thoughts without identifying with them, you find peace.`,
            `Chapter Three. Pain comes from resisting what is. When you accept the present moment as it is, suffering disappears. Pain is created by the mind clinging to the past.`,
            `Chapter Four. Presence is the key to happiness. When you are fully present, you feel joy, love, and peace. These are not things you find outside; they are your natural state.`,
            `Chapter Five. The book teaches you to let go of the need to control. Surrender does not mean giving up; it means accepting what is. When you surrender to the now, you become free.`
        ]
    },
    "Educated": {
        author: "Tara Westover",
        chapters: [
            `Chapter One. Tara Westover was born in the mountains of Idaho to a survivalist family. Her father did not believe in public schools, hospitals, or the government. She had no birth certificate and never set foot in a classroom until she was seventeen.`,
            `Chapter Two. Her childhood was filled with hard work in her father's scrap yard and her mother's herbal medicine business. There were accidents, injuries, and abuse, but no doctors. She learned to read only from the Bible and a few old textbooks.`,
            `Chapter Three. One of her brothers, Tyler, taught himself enough to go to college. This inspired Tara to try. She bought a math book and taught herself trigonometry. She took the ACT exam and was accepted to Brigham Young University.`,
            `Chapter Four. At university, Tara was shocked by how much she did not know. She had never heard of the Holocaust or the civil rights movement. She studied hard, asked questions, and eventually earned a PhD from Cambridge University.`,
            `Chapter Five. Educated is about the power of knowledge to transform a life. It is also about the painful cost of leaving a family behind to become your own person.`
        ]
    },
    "The Psychology of Money": {
        author: "Morgan Housel",
        chapters: [
            `Chapter One. Doing well with money is not about being smart. It is about behavior. The way you act matters more than what you know. People with average intelligence can be wealthy if they have patience and discipline.`,
            `Chapter Two. Luck and risk are siblings. Every financial success involves some luck, and every failure involves some risk. You can never fully control outcomes, so you should leave room for error.`,
            `Chapter Three. Never enough is a dangerous trap. The hardest financial skill is to stop moving the goalpost. When you achieve a goal, stop and enjoy it.`,
            `Chapter Four. Compounding is magic. Warren Buffett made most of his wealth after age sixty-five. The secret is not high returns; it is time. Start early and stay invested.`,
            `Chapter Five. Wealth is what you do not see. Spending money shows income, not wealth. True wealth is the money you save and invest, giving you freedom and peace of mind.`
        ]
    },
    "The Hobbit": {
        author: "J.R.R. Tolkien",
        chapters: [
            `Chapter One. In a hole in the ground there lived a hobbit named Bilbo Baggins. He loved comfort, good food, and peace. One day, the wizard Gandalf arrived at his door, and thirteen dwarves followed. They invited Bilbo on an adventure to reclaim their mountain home from a dragon named Smaug.`,
            `Chapter Two. Bilbo left his comfortable home and traveled with the dwarves. He was captured by trolls, escaped, and later found a magic ring in a dark cave. There he met Gollum, a strange creature who spoke in riddles.`,
            `Chapter Three. The company passed through the Misty Mountains, where they were captured by goblins. Bilbo used the ring to become invisible and saved the dwarves from the goblins.`,
            `Chapter Four. At the edge of Mirkwood Forest, Bilbo fought giant spiders and rescued his friends. Later, the dwarves were captured by elves, and Bilbo again used his ring to free them.`,
            `Chapter Five. The company reached the Lonely Mountain. Bilbo crept into the dragon's lair and spoke to Smaug. The dragon attacked the town of Lake-town. In the end, the dragon was killed, and peace returned. Bilbo went home a changed hobbit.`
        ]
    },
    "Java: The Complete Reference": {
        author: "Herbert Schildt",
        chapters: [
            `Chapter One. Java is more than a programming language. It is a platform, a community, and a philosophy. James Gosling created Java in the early nineteen nineties at Sun Microsystems because he wanted a language that could run on any device, no matter what hardware or operating system it used. That idea became famous as "Write Once, Run Anywhere."`,
            `Chapter Two. How does Java achieve this? When you write Java code, the compiler does not turn it directly into machine code. Instead, it turns your code into bytecode, a special middle language. Then the Java Virtual Machine, or JVM, reads that bytecode and runs it on whatever computer you are using.`,
            `Chapter Three. In this book, you will learn the core building blocks of Java. First, variables and data types. Java is a strongly typed language, meaning every variable must have a declared type, such as int for whole numbers, double for decimals, boolean for true or false, and String for text.

Next, you learn about classes and objects. A class is a blueprint. An object is a real thing created from that blueprint.`,
            `Chapter Four. Then comes control flow. You will use if statements to make decisions, for loops and while loops to repeat actions, and switch statements to choose between many options.

After that, you learn about methods, which are blocks of code that perform a task and can return a value.`,
            `Chapter Five. Later in the book, you explore object-oriented programming in depth: inheritance, polymorphism, encapsulation, and abstraction. You also study arrays, collections, exceptions, and input and output.`,
            `Chapter Six. Java is still one of the most in-demand languages in the world. Learning it gives you the foundation to build Android apps, web servers, and large-scale software systems.`
        ]
    },
    "Head First Java": {
        author: "Kathy Sierra, Bert Bates",
        chapters: [
            `Chapter One. Most programming books are boring, and most people forget what they read. Head First Java was written to change that. It uses pictures, puzzles, stories, and real-world conversations to teach you Java in a way your brain actually remembers.`,
            `Chapter Two. The book starts with the big question: What is Java? Java is an object-oriented programming language. You design objects that have data and behavior, and then you make those objects work together.`,
            `Chapter Three. Next, the book explains how Java works under the hood. You write source code in a dot java file. Then the compiler creates a dot class file containing bytecode. That bytecode runs inside the JVM on any machine.`,
            `Chapter Four. Then you learn about variables. A variable is like a cup that holds a value. It has a type and a name. You can also have object references, which point to real objects in memory.`,
            `Chapter Five. You then learn methods and parameters. Methods are the verbs of your program. A method takes inputs, does something, and maybe gives back a result.`,
            `Chapter Six. Later chapters cover loops, conditional statements, arrays, and object-oriented design. By the end, you will be writing real Java programs and understanding why they work.`
        ]
    },
    "Effective Java": {
        author: "Joshua Bloch",
        chapters: [
            `Chapter One. Joshua Bloch's Effective Java is not a beginner's book. It is a collection of best practices gathered from decades of real-world Java development. It teaches you how to write Java code that is clean, safe, and easy to maintain.`,
            `Chapter Two. The first rule is: consider static factory methods instead of constructors. This gives you better naming, better control, and sometimes better performance.`,
            `Chapter Three. The next rule is about the singleton pattern. Bloch explains why the best way in modern Java is an enum with a single element. It is simple, safe, and impossible to break.`,
            `Chapter Four. He also warns about creating unnecessary objects. Then he talks about equality and hashCode. If two objects are equal according to equals, they must return the same hashCode.`,
            `Chapter Five. Another key chapter is about generics. Generics let you write code that works with many types while still being type-safe.`,
            `Chapter Six. He then covers enums, annotations, lambdas, streams, and concurrency. Each item is short, clear, and full of practical advice.`
        ]
    }
};

// --- READER STATE ---
let readerBook = null;
let readerChapter = 0;

function openBook(title) {
    const data = bookContents[title];
    if (!data) {
        alert("Book content not found for: " + title);
        return;
    }
    readerBook = data;
    readerChapter = 0;
    renderReader(title);
    const modalEl = document.getElementById('bookReaderModal');
    const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
    modal.show();
}

function renderReader(title) {
    document.getElementById('readerTitle').textContent = title;
    document.getElementById('readerAuthor').textContent = "by " + readerBook.author;
    document.getElementById('readerChapterLabel').textContent =
        `Chapter ${readerChapter + 1} of ${readerBook.chapters.length}`;

    const text = readerBook.chapters[readerChapter];
    document.getElementById('readerContent').innerHTML =
        text.split('\n\n').map(p => `<p>${p}</p>`).join('');

    document.getElementById('readerPrevBtn').disabled = readerChapter === 0;
    document.getElementById('readerNextBtn').disabled = readerChapter === readerBook.chapters.length - 1;
}

function nextChapter() {
    if (readerBook && readerChapter < readerBook.chapters.length - 1) {
        readerChapter++;
        renderReader(document.getElementById('readerTitle').textContent);
    }
}

function prevChapter() {
    if (readerBook && readerChapter > 0) {
        readerChapter--;
        renderReader(document.getElementById('readerTitle').textContent);
    }
}

// If index page sent ?book=Title, open it automatically on catalog page
document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const book = params.get('book');
    if (book && bookContents[book]) {
        openBook(book);
    }
});