# bo kodga e'tibor bermang bu shunchaki practice uchun

def reverse(word):
    letters = list(word)
    letters.reverse()
    rever = ''.join(letters)
    return f"{word} so'zi teskarisi {rever}"


print(reverse("hello"))
