const fs = require('fs');

async function getDataFromUrl(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return response.status;
    } else {
      return await response.json();
    }
  } catch (error) {
    console.error(error.message);
  }
}

async function getDataFromFile(filepath) {
  
}

function writeObject(filepath, object) {
fs.writeFile(filepath, JSON.stringify(object, undefined, 2), (err) => {
  if (err) throw err;
  console.log('status: writing json');
  });
  console.log('status: succesfully wrote json');
}

async function iterateApi(apiEndpoint, blacklist, isLocal) {
  // inits
  let iter = 0;
  let result;
  let db = {};
  let isLooping = true;

  // main loop -- get api responses till no more responses
  while (isLooping) {
    iter += 1;
    if (isLocal) {
      result = 0;
    } else {
      result = await getDataFromUrl(`https://pokeapi.co/api/v2/${apiEndpoint}/${iter}`);
    }
    
    // 404 response, i.e. index out of bound, i.e. end of api list
    if (result === 404) {
      break;

    // non 404 response -- something bad is happening
    } else if (typeof(result) === 'number') {
      throw new Error(`error: ${result.status}`); 
    
    // expected behavior!
    } else {
      for (let j = 0; j < omitFields.length; j++) {
        delete result[omitFields[j]];
      }
      db[iter] = result;
      process.stdout.write('\r' + progressStr + iter);
    }
  }

  // loop complete, write to file
  console.log(completionStr);
  writeObject(fileOutput, db);
}

async function main() {
  const url1 = 'https://pokeapi.co/api/v2/pokemon/';
  const omit1 = ['moves', 'sprites'];
  const prog1 = 'status: pokemon completed ';
  const comp1 = 'status: fetched all pokemon';
  const file1 = './assets/pokemon.json';


  await iterateApi('https://pokeapi.co/api/v2/pokemon/', ['moves', 'sprites'], 'status: pokemon completed ', 'status: fetched all pokemon', './assets/pokemon.json');
}

main();