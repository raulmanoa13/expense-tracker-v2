// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ExpenseTracker {

    struct Expense {
        string description;
        string category;
        uint amount;
        uint timestamp;
        bool deleted;
    }


    address public owner;


    mapping(address => Expense[]) private expenses;


    event ExpenseAdded(
        address indexed user,
        uint indexed id,
        string description,
        string category,
        uint amount,
        uint timestamp
    );


    event ExpenseUpdated(
        address indexed user,
        uint indexed id,
        string description,
        string category,
        uint amount
    );


    event ExpenseDeleted(
        address indexed user,
        uint indexed id
    );


    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }


    constructor() {
        owner = msg.sender;
    }



    // ADD EXPENSE

    function addExpense(
        string memory _description,
        string memory _category,
        uint _amount
    )
    public
    {

        require(_amount > 0, "Amount must be > 0");

        require(
            bytes(_description).length <= 100,
            "Description too long"
        );

        require(
            bytes(_category).length <= 50,
            "Category too long"
        );


        expenses[msg.sender].push(

            Expense({
                description:_description,
                category:_category,
                amount:_amount,
                timestamp:block.timestamp,
                deleted:false
            })

        );


        emit ExpenseAdded(
            msg.sender,
            expenses[msg.sender].length - 1,
            _description,
            _category,
            _amount,
            block.timestamp
        );

    }




    // UPDATE

    function updateExpense(
        uint _id,
        string memory _description,
        string memory _category,
        uint _amount
    )
    public
    {

        require(
            _id < expenses[msg.sender].length,
            "Invalid ID"
        );


        require(
            !expenses[msg.sender][_id].deleted,
            "Deleted"
        );


        require(
            _amount > 0,
            "Invalid amount"
        );


        require(
            bytes(_description).length <=100,
            "Description too long"
        );


        Expense storage e =
        expenses[msg.sender][_id];


        e.description = _description;
        e.category = _category;
        e.amount = _amount;


        emit ExpenseUpdated(
            msg.sender,
            _id,
            _description,
            _category,
            _amount
        );

    }




    // DELETE SOFT

    function deleteExpense(uint _id)
    public
    {

        require(
            _id < expenses[msg.sender].length,
            "Invalid ID"
        );


        require(
            !expenses[msg.sender][_id].deleted,
            "Already deleted"
        );


        expenses[msg.sender][_id].deleted = true;


        emit ExpenseDeleted(
            msg.sender,
            _id
        );

    }





    // GET USER EXPENSES

    function getExpenses()
    public
    view
    returns(Expense[] memory)
    {

        uint count;


        for(
            uint i=0;
            i<expenses[msg.sender].length;
            i++
        ){

            if(!expenses[msg.sender][i].deleted){
                count++;
            }

        }



        Expense[] memory result =
        new Expense[](count);



        uint index;


        for(
            uint i=0;
            i<expenses[msg.sender].length;
            i++
        ){

            if(!expenses[msg.sender][i].deleted){

                result[index] =
                expenses[msg.sender][i];

                index++;

            }

        }


        return result;

    }





    // TOTAL

    function getTotalExpense()
    public
    view
    returns(uint total)
    {

        for(
            uint i=0;
            i<expenses[msg.sender].length;
            i++
        ){

            if(!expenses[msg.sender][i].deleted){

                total +=
                expenses[msg.sender][i].amount;

            }

        }

    }





    // COUNT

    function getExpenseCount()
    public
    view
    returns(uint count)
    {

        for(
            uint i=0;
            i<expenses[msg.sender].length;
            i++
        ){

            if(!expenses[msg.sender][i].deleted){
                count++;
            }

        }

    }





    // SINGLE

    function getExpense(uint _id)
    public
    view
    returns(Expense memory)
    {

        require(
            _id < expenses[msg.sender].length,
            "Invalid ID"
        );


        return expenses[msg.sender][_id];

    }



    // ADMIN CHECK

    function getUserExpenseCount(address user)
    public
    view
    onlyOwner
    returns(uint)
    {
        return expenses[user].length;
    }
}