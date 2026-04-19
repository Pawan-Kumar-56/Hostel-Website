correct="secret"
user=" "

while [ "$user"!="$correct" ]
do 
    echo -n "Enter password: ";
    read user ;
    if [ "$user" = "$correct" ]
    then
        echo "Access granted";
    else 
        echo "Try again";
    fi
done



















# #!/bin/bash

# # Define the correct password
# CORRECT_PASSWORD="secret123"
# USER_INPUT=""

# # Loop until the input matches the correct password
# while [ "$USER_INPUT" != "$CORRECT_PASSWORD" ]
# do
#     echo -n "Enter password: "
#     read -s USER_INPUT
#     echo 
    
#     if [ "$USER_INPUT" != "$CORRECT_PASSWORD" ]; then
#         echo "Incorrect password. Try again."
#     fi
# done

# echo "Access Granted!"

