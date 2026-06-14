document.querySelectorAll('a[href^="#]').forEach(anchor =>{anchor.addEventListener('click', function(e){
    e.preventDefault(
    );
    document.querySelector(this.getAttribute('href')).scrollintoview({
        behavior: 'smooth'
    });
});
});

const shweOhn = document.querySelectorAll('.shweOhn');
shweOhn.forEach(card =>{
    card.addEventListener('mouseenter', function()){
        this.style.trsnsfrom = 'translateY(-15px)';
    }
})

        card.addEventListener('moseleave' , function()){
            this.style.trsnsfrom = 'translateY(0)';
        });
    });