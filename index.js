// const {command } = require ('commander');
// const program = new Command();
// let ctr = 0;

// program
//     .name('string-count')
//     .description('CLI to some JS')
//     .version('0.0.1');


// program.command('split')
//     .description('split a string into substrings and displays as an array')
//     .arguement('<string>', 'string to split')
//     .option('--first' , 'display just the first substring')
//     .option('-s, --separator <char>', 'separator charactor', ',')
//     .action((str , options) => {

//         const parts = str.split(options.separator);

//         let ctr = parts.length;

//         if (options.first) {
//           console.log(parts[0]);  
//         } else {
//             console,log(parts);
//         }

//         console.log('count:' , ctr);


//     });

// program.parse();




// #!/usr/bin/env node

const { Command } = require('commander');
const program = new Command();

program
  .name('string-count')
  .description('CLI to split a string')
  .version('0.0.1');

program
  .command('split')
  .description('split a string into substrings and display as an array')
  .argument('<string>', 'string to split')
  .option('--first', 'display just the first substring')
  .option('-s, --separator <char>', 'separator character', ',')
  .action((str, options) => {
    const parts = str.split(options.separator);

    const ctr = parts.length;

    if (options.first) {
      console.log(parts[0]);
    } else {
      console.log(parts);
    }

    console.log('count:', ctr);
  });

program.parse();