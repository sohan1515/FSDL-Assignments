def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

def divide(a, b):
    if b == 0:
        return "Error: Division by zero"
    return a / b

def main():
    print("Basic Calculator")
    print("Operations: +, -, *, /")
    print("Type 'exit' to quit")

    while True:
        operation = input("Enter operation (+, -, *, /): ").strip()
        if operation.lower() == 'exit':
            break
        if operation not in ['+', '-', '*', '/']:
            print("Invalid operation. Please try again.")
            continue

        try:
            num1 = float(input("Enter first number: "))
            num2 = float(input("Enter second number: "))
        except ValueError:
            print("Invalid numbers. Please try again.")
            continue

        if operation == '+':
            result = add(num1, num2)
        elif operation == '-':
            result = subtract(num1, num2)
        elif operation == '*':
            result = multiply(num1, num2)
        elif operation == '/':
            result = divide(num1, num2)

        print(f"Result: {result}")

if __name__ == "__main__":
    main()