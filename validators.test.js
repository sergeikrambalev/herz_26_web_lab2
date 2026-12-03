const { isValidEmail, isValidPassword, isValidAge } = require('./validators.js');

describe('isValidEmail', () => {
    // --- Валидные сценарии ---
    test('должен возвращать true для корректного email', () => {
    // Проверяем базовый валидный email с локальной частью, @, доменом и точкой
    expect(isValidEmail('user@example.com')).toBe(true);
    });

    test('должен возвращать true для email с поддоменом', () => {
    // Email с поддоменом также соответствует формату
    expect(isValidEmail('user@mail.example.com')).toBe(true);
    });

    test('должен возвращать true для email с точками в локальной части', () => {
    // Точки в локальной части допустимы по спецификации regex
    expect(isValidEmail('first.last@example.com')).toBe(true);
    });

    // --- Невалидные сценарии формата ---
    test('должен возвращать false, если в домене отсутствует точка', () => {
    // Отсутствие точки в доменной части нарушает формат
    expect(isValidEmail('user@example')).toBe(false);
    });

    test('должен возвращать false, если отсутствует символ @', () => {
    // Без разделителя @ email не может быть корректным
    expect(isValidEmail('userexample.com')).toBe(false);
    });

    test('должен возвращать false для пустой строки', () => {
    // Пустая строка не содержит ни локальной части, ни @, ни домена
    expect(isValidEmail('')).toBe(false);
    });

    test('должен возвращать false, если email содержит пробелы', () => {
    // Regex запрещает любые пробельные символы
    expect(isValidEmail('user @example.com')).toBe(false);
    });

    test('должен возвращать false, если домен начинается с точки', () => {
    // После @ требуется хотя бы один символ до точки
    expect(isValidEmail('user@.com')).toBe(false);
    });

    test('должен возвращать false, если email заканчивается точкой', () => {
    // После точки должен быть хотя бы один символ домена
    expect(isValidEmail('user@example.')).toBe(false);
    });

    test('должен возвращать false, если отсутствует локальная часть', () => {
    // Перед @ должен быть хотя бы один символ
    expect(isValidEmail('@example.com')).toBe(false);
    });

    // --- Некорректные типы аргументов ---
    test('должен возвращать false для null', () => {
    // null не является строкой — проверка typeof должна отклонить значение
    expect(isValidEmail(null)).toBe(false);
    });

    test('должен возвращать false для undefined', () => {
    // undefined не является строкой
    expect(isValidEmail(undefined)).toBe(false);
    });

    test('должен возвращать false для числа', () => {
    // Числовой тип не проходит проверку typeof === 'string'
    expect(isValidEmail(12345)).toBe(false);
    });

    test('должен возвращать false для объекта', () => {
    // Объект не является строкой
    expect(isValidEmail({ email: 'user@example.com' })).toBe(false);
    });

    test('должен возвращать false для массива', () => {
    // Массив не является строкой
    expect(isValidEmail(['user@example.com'])).toBe(false);
    });

    test('должен возвращать false для булевого значения', () => {
    // Булево значение не является строкой
    expect(isValidEmail(true)).toBe(false);
    });
    
    // --- Валидные сценарии с обёртками ---
    test('должен возвращать true для обёртки String с корректным email', () => {
        // Обёртка String должна трактоваться как строка (исправление #2)
        expect(isValidEmail(new String('user@example.com'))).toBe(true);
    });

    // --- Невалидные сценарии формата (граничные случаи с точками) ---
    test('должен возвращать false, если email заканчивается точкой после TLD', () => {
        // Точка в самом конце недопустима
        expect(isValidEmail('user@example.com.')).toBe(false);
    });

    test('должен возвращать false, если в домене две точки подряд', () => {
        // Пустая метка домена недопустима
        expect(isValidEmail('user@example..com')).toBe(false);
    });

    test('должен возвращать false, если домен начинается с точки (с поддоменом)', () => {
        // user@.example.com — точка сразу после @
        expect(isValidEmail('user@.example.com')).toBe(false);
    });

    test('должен возвращать false для email вида a@b.c.', () => {
        // Точка в конце доменной части
        expect(isValidEmail('a@b.c.')).toBe(false);
    });

    test('должен возвращать false для email вида a@.b.c', () => {
        // Точка в начале доменной части
        expect(isValidEmail('a@.b.c')).toBe(false);
    });
});

describe('isValidPassword', () => {
    // --- Валидные сценарии ---
    test('должен возвращать true для пароля длиной ровно 8 символов с буквой и цифрой', () => {
    // Граничное значение минимальной длины — пароль валиден
    expect(isValidPassword('abcdefg1')).toBe(true);
    });

    test('должен возвращать true для длинного пароля с буквами и цифрами', () => {
    // Пароль большей длины также соответствует требованиям
    expect(isValidPassword('StrongPass123')).toBeTruthy();
    });

    test('должен возвращать true для пароля с Unicode-буквами и цифрой', () => {
    // Regex \p{L} поддерживает буквы из разных алфавитов
    expect(isValidPassword('пароль1234')).toBe(true);
    });

    // --- Невалидные сценарии ---
    test('должен возвращать false для пароля длиной 7 символов', () => {
    // Длина меньше минимально допустимой (8)
    expect(isValidPassword('abcdef1')).toBe(false);
    });

    test('должен возвращать false для пароля, состоящего только из букв', () => {
    // Отсутствие цифры нарушает требование
    expect(isValidPassword('abcdefgh')).toBeFalsy();
    });

    test('должен возвращать false для пароля, состоящего только из цифр', () => {
    // Отсутствие буквы нарушает требование
    expect(isValidPassword('12345678')).toBe(false);
    });

    test('должен возвращать false для пустой строки', () => {
    // Пустая строка имеет длину 0, что меньше 8
    expect(isValidPassword('')).toBe(false);
    });

    test('должен возвращать false для пароля из спецсимволов и цифр без букв', () => {
    // Даже при достаточной длине отсутствие буквы делает пароль невалидным
    expect(isValidPassword('!@#$%^&*123')).toBe(false);
    });

    // --- Некорректные типы аргументов ---
    test('должен возвращать false для null', () => {
    // null не является строкой
    expect(isValidPassword(null)).toBe(false);
    });

    test('должен возвращать false для undefined', () => {
    // undefined не является строкой
    expect(isValidPassword(undefined)).toBeFalsy();
    });

    test('должен возвращать false для числа', () => {
    // Числовой тип не проходит проверку typeof
    expect(isValidPassword(12345678)).toBe(false);
    });

    test('должен возвращать false для объекта', () => {
    // Объект не является строкой
    expect(isValidPassword({ password: 'abcdefg1' })).toBe(false);
    });

    test('должен возвращать false для массива', () => {
    // Массив не является строкой
    expect(isValidPassword(['abcdefg1'])).toBe(false);
    });

    test('должен возвращать false для булевого значения', () => {
    // Булево значение не является строкой
    expect(isValidPassword(false)).toBe(false);
    });

    // --- Валидные сценарии с обёртками ---
    test('должен возвращать true для обёртки String с валидным паролем', () => {
        // Обёртка String должна трактоваться как строка (исправление #2)
        expect(isValidPassword(new String('abcdefg1'))).toBe(true);
    });

    test('должен возвращать false для обёртки String с коротким паролем', () => {
        // Длина всё равно проверяется
        expect(isValidPassword(new String('abc1'))).toBe(false);
    });
});

describe('isValidAge', () => {
    // --- Валидные сценарии ---
    test('должен возвращать true для нижней границы возраста (14)', () => {
    // 14 — минимальный допустимый возраст, включительно
    expect(isValidAge(14)).toBe(true);
    });

    test('должен возвращать true для верхней границы возраста (120)', () => {
    // 120 — максимальный допустимый возраст, включительно
    expect(isValidAge(120)).toBeTruthy();
    });

    test('должен возвращать true для возраста в середине диапазона', () => {
    // Значение внутри диапазона валидно
    expect(isValidAge(30)).toBe(true);
    });

    // --- Невалидные сценарии ---
    test('должен возвращать false для возраста 13 (ниже нижней границы)', () => {
    // 13 меньше минимально допустимого значения 14
    expect(isValidAge(13)).toBe(false);
    });

    test('должен возвращать false для возраста 121 (выше верхней границы)', () => {
    // 121 больше максимально допустимого значения 120
    expect(isValidAge(121)).toBeFalsy();
    });

    test('должен возвращать false для дробного числа в диапазоне', () => {
    // Number.isInteger отклоняет дробные значения
    expect(isValidAge(25.5)).toBe(false);
    });

    test('должен возвращать false для отрицательного числа', () => {
    // Отрицательные значения выходят за диапазон
    expect(isValidAge(-5)).toBe(false);
    });

    test('должен возвращать false для нуля', () => {
    // 0 меньше нижней границы 14
    expect(isValidAge(0)).toBe(false);
    });

    test('должен возвращать false для NaN', () => {
    // NaN не является целым числом по определению Number.isInteger
    expect(isValidAge(NaN)).toBe(false);
    });

    test('должен возвращать false для Infinity', () => {
    // Infinity не является целым числом
    expect(isValidAge(Infinity)).toBe(false);
    });

    // --- Некорректные типы аргументов ---
    test('должен возвращать false для null', () => {
    // null не является числом — Number.isInteger возвращает false
    expect(isValidAge(null)).toBe(false);
    });

    test('должен возвращать false для undefined', () => {
    // undefined не является числом
    expect(isValidAge(undefined)).toBeFalsy();
    });

    test('должен возвращать false для строки', () => {
    // Строка не проходит проверку Number.isInteger
    expect(isValidAge('25')).toBe(false);
    });

    test('должен возвращать false для объекта', () => {
    // Объект не является целым числом
    expect(isValidAge({ age: 25 })).toBe(false);
    });

    test('должен возвращать false для массива', () => {
    // Массив не является целым числом
    expect(isValidAge([25])).toBe(false);
    });

    test('должен возвращать false для булевого значения', () => {
    // Булево значение не является целым числом
    expect(isValidAge(true)).toBe(false);
    });
    
    // --- Валидные сценарии с обёртками и BigInt ---
    test('должен возвращать true для обёртки Number с валидным возрастом', () => {
        // Обёртка Number должна распаковываться (исправление #3)
        expect(isValidAge(new Number(25))).toBe(true);
    });

    test('должен возвращать true для BigInt в диапазоне', () => {
        // BigInt — целое число по смыслу спецификации (исправление #3)
        expect(isValidAge(25n)).toBe(true);
    });

    test('должен возвращать true для BigInt на нижней границе', () => {
        expect(isValidAge(14n)).toBe(true);
    });

    test('должен возвращать true для BigInt на верхней границе', () => {
        expect(isValidAge(120n)).toBe(true);
    });

    // --- Невалидные сценарии с обёртками и BigInt ---
    test('должен возвращать false для обёртки Number с возрастом ниже границы', () => {
        expect(isValidAge(new Number(13))).toBe(false);
    });

    test('должен возвращать false для обёртки Number с дробным значением', () => {
        expect(isValidAge(new Number(25.5))).toBe(false);
    });

    test('должен возвращать false для BigInt ниже нижней границы', () => {
        expect(isValidAge(13n)).toBe(false);
    });

    test('должен возвращать false для BigInt выше верхней границы', () => {
        expect(isValidAge(121n)).toBe(false);
    });
});
