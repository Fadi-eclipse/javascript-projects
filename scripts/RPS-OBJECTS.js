                     let score = JSON.parse(localStorage.getItem('score')) || {
                        wins: 0,
                        losses: 0,
                        ties: 0
                      };


                      let computerMove = '';
                      let result = '';
                      let display = document.querySelector(".js-score");
                      display.innerHTML = (`
                     Wins: ${score.wins}.   Losses: ${score.losses}.   Ties: ${score.ties}.`);



              function playGame(playerMove){

                   pickComputerMove();

                  if(playerMove === '🪨'){

                        if (computerMove === '✂️'){

                          result = 'You win!!!'; }
                        else if(computerMove === '📃'){

                          result = 'You lose!';}
                        else{

                          result = `It's a Tie`;}
                      }
                        if(playerMove === '📃'){

                        if (computerMove ==='🪨'){

                          result = 'You win!!!'; }

                        else if(computerMove === '✂️'){

                          result = 'You lose!';}

                        else{

                          result = `It's a Tie`;}
                      }
                    if(playerMove === '✂️'){

                        if (computerMove === '📃'){

                          result = 'You win!!!';}

                        else if(computerMove === '🪨'){
                          result = 'You lose!';}

                        else{
                          result = `It's a Tie`;}
                      } 
                      
                      
                      if(result === 'You win!!!') {
                        ++score.wins;
                      }
                      else if(result ==='You lose!'){
                        ++score.losses;
                      }
                      else{
                        ++score.ties;
                      }
                      localStorage.setItem('score', JSON.stringify(score));

                     display.innerHTML = (`Wins: ${score.wins}.   Losses: ${score.losses}.   Ties: ${score.ties}.`);
                     document.querySelector('.js-outcome').innerHTML = (result);
                     document.querySelector('.js-result').innerHTML = (`You ${playerMove} - ${computerMove} Computer `);

                  

                    }


                      function pickComputerMove(){
                        const randomNumber = Math.random();
                          if(randomNumber >= 0 && randomNumber < 1/3){
                            computerMove = '🪨'; } 
                          else if (randomNumber >= 1/3 && randomNumber < 2/3){
                            computerMove = '📃';}
                          else{
                            computerMove = '✂️';}
                              }