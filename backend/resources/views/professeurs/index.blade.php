<h2>Ajouter un professeur</h2>

<form method="POST" action="/professeurs">
    @csrf
    <input type="text" name="nom" placeholder="Nom" required>
    <input type="email" name="email" placeholder="Email" required>
    <button type="submit">Ajouter</button>
</form>

<hr>

<h2>Liste des professeurs</h2>

@foreach($professeurs as $p)
    {{ $p->nom }} - {{ $p->email }}

    <a href="/professeurs/{{ $p->id }}">Modifier</a>

    <form method="POST" action="/professeurs/{{ $p->id }}" style="display:inline">
        @csrf
        @method('DELETE')
        <button type="submit">Supprimer</button>
    </form>

    <br>
@endforeach

