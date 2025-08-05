$(document).ready(function() {

    $('form').on('submit', function(e) {
    e.preventDefault();

    const novaTarefa = $('#nova-tarefa').val(); 
    const novoItem = $('<li></li>').text(novaTarefa);

    novoItem.on('click', function() {
        $(this).toggleClass('riscado');
    });

    $('#lista').append(novoItem);
    $('#nova-tarefa').val('');
});
});
