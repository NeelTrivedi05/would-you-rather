import random

def get_category():
    categories = {
        'Deep': [
            'Have a perfect memory for your entire life',
            'Never have to worry about money again',
            'Be able to read any book you want instantly',
            'Have a special connection with nature',
            'Be able to communicate with animals',
            'Have a never-ending supply of clean water and food',
            'Be able to travel anywhere in the world for free',
            'Have a private island with a luxurious mansion',
            'Be able to control the weather',
            'Have a magical book that grants your wishes',
            'Be able to time travel to any point in history',
            'Have a secret identity as a superhero',
            'Be able to shapeshift into any animal',
            'Have a special gift that allows you to heal others',
            'Be able to see the future',
            'Have a never-ending supply of money',
            'Be able to live forever',
            'Have a private jet and unlimited travel budget',
            'Be able to attend any event or concert for free',
            'Have a personal assistant who does everything for you',
            'Be able to control technology with your mind',
            'Have a special talent that makes you famous',
            'Be able to write a bestselling novel',
            'Have a successful business that brings in millions of dollars',
            'Be able to solve any puzzle or mystery',
            'Have a PhD from a prestigious university',
            'Be able to speak any language fluently'
        ],
        'Tech': [
            'Have the latest smartphone every year',
            'Be able to automate any task with technology',
            'Have access to the latest gadgets and innovations',
            'Be able to use AI to make your life easier',
            'Have a personal robot that does everything for you',
            'Be able to control robots and drones with your mind',
            'Have a special app that grants your wishes',
            'Be able to hack into any computer system',
            'Have a virtual reality headset that transports you to other worlds',
            'Be able to create your own video games',
            'Have a 3D printer that can make anything you want',
            'Be able to use augmented reality to enhance your life',
            'Have a special device that can translate any language',
            'Be able to use cryptocurrency to buy anything you want',
            'Have a personal AI assistant that can do everything for you',
            'Be able to use blockchain technology to secure your data',
            'Have a virtual reality body that allows you to teleport anywhere',
            'Be able to create your own social media platform',
            'Have a special app that can help you learn any skill',
            'Be able to use the internet of things (IoT) to control your life',
            'Have a personal drone that can do anything for you'
        ],
        'Situation': [
            'Live in a big city or a small town',
            'Travel anywhere in the world for free, but never be able to stay in one place for more than a week',
            'Be stranded on a deserted island with limited resources',
            'Have to live in a homeless shelter for a year',
            'Be forced to move to a different country without any money',
            'Have to work multiple jobs to make ends meet',
            'Be stuck in a traffic jam for hours',
            'Have to take a road trip across the country alone',
            'Be forced to go on a diet for a month',
            'Have to give up your favorite hobby or activity',
            'Be stuck in an elevator with no way out',
            'Have to attend a family reunion with relatives you don\'t get along with',
            'Be forced to move into a tiny apartment',
            'Have to work night shifts for a year',
            'Be stuck in a meeting that never ends',
            'Have to take a break from social media for a month',
            'Be forced to learn a new language for a project',
            'Have to give up your phone or computer for a week',
            'Be stuck on a plane with no way to escape',
            'Have to attend a wedding without being invited'
        ],
        'Love': [
            'Fall deeply in love with someone who is perfect for you',
            'Be able to fall asleep instantly wherever you are, but never have any meaningful relationships',
            'Have to choose between two people you love equally',
            'Be stuck in a long-term relationship that isn\'t fulfilling',
            'Have to go on a blind date and try to make it work',
            'Be forced to live with a roommate who you don\'t get along with',
            'Have to take a break from dating for a year',
            'Be stuck in a friendship that turns into something more',
            'Have to choose between family loyalty and romantic love',
            'Be forced to go on a date with someone you barely know',
            'Have to end a relationship due to circumstances beyond your control',
            'Be stuck in a cycle of breakups and makeups',
            'Have to navigate online dating and find meaningful connections',
            'Be forced to move away from loved ones for work or school',
            'Have to deal with a toxic partner who doesn\'t love you back',
            'Be stuck in a situation where you have to pretend to be interested in someone',
            'Have to choose between personal growth and romance',
            'Be forced to attend a couples therapy session',
            'Have to navigate the dating app scene and find real connections'
        ],
        'Miscellaneous': [
            'Have a million dollars, but never be able to use it',
            'Be able to eat your favorite food for breakfast, lunch and dinner every day',
            'Have a private movie theater in your home',
            'Be able to play any musical instrument you want without practice',
            'Have a special talent that makes you famous',
            'Be able to speak any language fluently',
            'Have access to the latest gadgets and innovations',
            'Be able to control technology with your mind',
            'Have a personal assistant who does everything for you',
            'Be able to travel anywhere in the world for free',
            'Have a 3D printer that can make anything you want',
            'Be able to create your own video games',
            'Have a virtual reality headset that transports you to other worlds',
            'Be able to hack into any computer system',
            'Have a special app that grants your wishes',
            'Be able to use augmented reality to enhance your life',
            'Have a personal robot that does everything for you',
            'Be able to live forever',
            'Have a never-ending supply of clean water and food',
            'Be able to time travel to any point in history'
        ]
    }

    print("Welcome to the Would You Rather game!")
    print("Choose a category:")
    print("1. Deep")
    print("2. Tech")
    print("3. Situation")
    print("4. Love")
    print("5. Miscellaneous")

    choice = input("Enter your choice (1-5): ")

    if choice == "1":
        category = categories['Deep']
    elif choice == "2":
        category = categories['Tech']
    elif choice == "3":
        category = categories['Situation']
    elif choice == "4":
        category = categories['Love']
    elif choice == "5":
        category = categories['Miscellaneous']
    else:
        print("Invalid choice. Please try again.")
        return get_category()

    game = {
        'question': random.choice(category),
        'choices': [f"Option {i+1}: {random.choice(['Yes', 'No'])}",
                    f"Option {i+2}: {random.choice(['Yes', 'No'])}"]
    }

    print("\nYour turn!")
    for i, option in enumerate(game['choices']):
        print(f"{option}")

    choice = input("\nEnter the number of your chosen answer: ")

    if game['choices'][int(choice)-1] == "Option 1: Yes":
        print("You chose to...", game['question'])
    elif game['choices'][int(choice)-1] == "Option 2: Yes":
        print("You chose to...", game['question'])
    else:
        print("You didn't choose this question.")

def main():
    category = get_category()
    play_game(category)

if __name__ == "__main__":
    main()