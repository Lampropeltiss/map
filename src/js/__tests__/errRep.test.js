import ErrorRepository from "../errRep";

test.each([
    [
        [
            'type error',
            'num error',
            'scale error',
            'temp error',
        ],
        4
    ]
])('should add arrors to repository', (errorsList, amount) => {
    const rep = new ErrorRepository;
    rep.fillRepository(errorsList);
    expect(rep.errors.size).toBe(amount);
})

test('should fill repository with start data', () => {
    const rep = new ErrorRepository;
    rep.initRepository();
    expect(rep.errors.size).toBe(4);
})

test.each([
    [0, 'type error'],
    [2, 'scale error'],
])('should return error by code', (code, expected) => {
    const rep = new ErrorRepository;
    rep.initRepository();
    const errorText = rep.translate(code);
    expect(errorText).toEqual(expected);
})

test.each([
    [5, 'Unknown error']
])('should return Unknown error', (code, expected) => {
    const rep = new ErrorRepository;
    rep.initRepository();
    const errorText = rep.translate(code);
    expect(errorText).toEqual(expected);
})
