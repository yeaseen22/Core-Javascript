const languages = [
    { title: "JavaScript", type: "scripting" },
    { title: "Java", type: "normal" },
    { title: "Python", type: "scripting" },
    { title: "Go", type: "normal" }
];
// console.log(
//     "Languages\n",
//     languages,
//     "\n-----------------------------------------------"
// );

let scriptingLanguages = {};

/**
 * way 1
 */
languages.forEach((language) => {
    const type = language.type

    if (!scriptingLanguages[type]) {
        scriptingLanguages[type] = []
    }

    scriptingLanguages[type].push(language)
})

/** way 2 */

languages.reduce((res, language) => {
    const type = language.type;

    if (!res[type]) {
        res[type] = []
    }
    res[type].push(language)
    return res
}, {})

// scriptingLanguages = Object.groupBy(languages, (langs) => langs.type)
// console.dir('langues', scriptingLanguages);


const tZeroThree = [1, 2, 3, 4, 5, 6];
console.log('tzerothree', tZeroThree.length - 2);

for (let i = 0; i < tZeroThree.length; i++) {
    if (tZeroThree[i] % 2 != 0) {
        console.log('odd index wise value of array', tZeroThree[i]);
    }
}