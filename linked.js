export class Node{
    constructor(value=null,nextnode=null){
        this.value=value;
        this.nextnode=nextnode;
    }
};

export class LinkedList{
    constructor(head=null,tail=null,length=0){
        this.head=head;
        this.tail=tail;
        this.length=length;
    }

    append(value){
        let node= new Node(value)
        if(this.head===null){
            this.head=node;
            this.tail=node;
            this.length+=1;
        }else{
            this.tail.nextnode=node;
            this.tail=node;
            this.length+=1;
        }
    }
    
    prepend(value){
        let node= new Node(value);
        if(this.head===null){
            this.head=node;
            this.tail=node;
            this.length+=1;
        }else{
            node.nextnode=this.head;
            this.head=node;
            this.length+=1
        }
    }

    size(){
        return this.length;
    }

    at(index){
        if (index < 0 || index >= this.length) {
        return null;
        }else{
            let node=this.head;
            for(let i=0;i<index;i++){
                node=node.nextnode;
            }
        return node;
        }
    }

    contains(value){
        let node=this.head;
        while(node!==null){
            if(node.value===value){
                return true
            }
            node=node.nextnode;
        }
        return false;
        }
    
    find(value){
    let node=this.head;
    let index=0;
    while(node!==null){
        if(node.value===value){
            return index
        }
        node=node.nextnode;
        index++;
    }
    return null;
    }

    toString(){
        let string='';
        let node=this.head;
        while(node!==null){
            string+=`( ${node.value} ) -> `
            node=node.nextnode;
        }
        string+='null';
        return string;
    }

    // insertAt(index,value){
    //     let node=new Node(value);
    //     let list=this.head;
    //     for(let i=0;i<index;i++){

    //     }
    // }
};