
    function nazwaFunkcji() {
        console.log("To jest przykładowa funkcja.");
    }

    function delta(a, b, c) {
        return b**2 - 4*a*c;
    }

    function polekwadratu(a) {
        return a*a;
    }

    function obwodkwadratu(a) {
        return 4*a;
    }

    function poleprostokata(a, b) {
        return a*b;
    }

    function obwodprostokata(a, b) {
        return 2*(a+b);
    }   

    


    function quicksort(arr) {
        if (arr.length <= 1) {
            return arr;
        }

        let pivot = arr[0];
        let left = [];
        let right = [];

        for (let i = 1; i < arr.length; i++) {
            arr[i] < pivot ? left.push(arr[i]) : right.push(arr[i]);
        }

        return quicksort(left).concat(pivot, quicksort(right));
    };

    console.log("dla kwadratu o boku 5: pole = " + polekwadratu(5) + ", obwód = " + obwodkwadratu(5));

    //console.log(delta(1, 5, 6));


    //console.log("To jest przykładowa funkcja.");
    // console.log("To jest przykładowa funkcja.");
    // console.log("To jest przykładowa funkcja.");
    // console.log("To jest przykładowa funkcja.");
    // console.log("To jest przykładowa funkcja.");

    //nazwaFunkcji()
    // nazwaFunkcji()
    // nazwaFunkcji()
    // nazwaFunkcji()
    // nazwaFunkcji()