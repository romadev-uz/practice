''' CLASS
    (1) What is class
    (2) ordinary vs static properties
    (3) special methods
'''


print("===== What is class =====")
# class - blueprint for objects creation!
# structure > state constructor method


class Person():
    # state
    message = "static state property"

    # constructor
    def __init__(self, name, age):
        self.name = name
        self.age = age
        pass

    # method
    def introduce(self):
        print(f"{self.name} says: How do you do!")

    def say_age(self):
        print(f"{self.name} says I am {self.age}!")

    @classmethod
    def explain(cls):
        print("static method property executed!")


person1 = Person("Rafael", 21)
person2 = Person("Max", 27)
person3 = Person("Jack", 26)

# ordinary state
name = person1.name
print("person1.name:", name)

# ordinary method
person1.introduce()
person2.say_age()

#
#
#

print("===== ordinary vs static properties =====")
# static state
new_message = Person.message
print("new_message:", new_message)

# static method
Person.explain()

#
#
#
