global with sharing class SoapIntegration {
     webService static Decimal add(integer a, integer b) {
        return a + b;
    }

    // Subtraction
    webService static Decimal subtract(integer a, integer b) {
        return a - b;
    }

    // Multiplication
    webService static Decimal multiply(integer a, integer b) {
        return a * b;
    }

    // Division with zero check
    webService static Decimal divide(integer a, integer b) {
        if (b == 0) {
            system.debug('Cannot divide by zero');
        }
        return a / b;
    }
}