// 1. Using dot and bracket notation, modify the existing object values to replace the information with your own

var me = {
    'name': 'Jake Overall',
    'age': 29,
    'hair color': 'brown'
};
me.name = 'Test Name';
me['age'] = 11;
console.log('me', me)

// 2. Iterate over the object to console.log the property or key names
Object.keys(me).forEach(key => console.log('key', key))
